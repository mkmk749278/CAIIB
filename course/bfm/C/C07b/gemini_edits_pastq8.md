---

## repo: CAIIB id: C07b rows: 0 covered_before: 0 partly_before: 0 missing_before: 0 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

0 recalled rows in C07b_recalls.csv; audited full lesson against C07b_facts.md and 2026 exam pattern for traps, case readiness, and flow.

- **Scope checked**: `C07b_lines.txt` (`N001`–`N110`) covers investment portfolio classification, valuation, reclassification, and IFR (`F27`–`F34`), plus trading-book scope and market-risk capital (`F15`, `F22`–`F26`), opening with a warm-up check on the 5% broker cap (`F11`).
- **Gaps and exam-readiness upgrades applied**:
  - Added statement I-II-III and NOT/EXCEPT trap pointers for sui generis treatment of subsidiaries/JVs/associates (`F27`), the full set of seven HTM 5% sales exclusions plus the rule that a repo from HTM is not a sale (`F29`), AFS-Reserve CET1 inclusion versus its bar on paying dividends or AT1 coupons (`F30`), and prospective reclassification from the first day of the next reporting period with both Board and prior RBI DoS approval (`F32`).
  - Added exact horizontal disallowance percentages (`40% / 30% / 30% / 40% / 100%`, `F25`), the 9% capital charge on whole-bank FX net open position (`F26`), the Simplified Standardised Approach no-credit rule for internal risk transfers effective 1 April 2027 (`F26`), and the exact below-the-line destinations for discontinued commercial-bank IFR balances as on 17 May 2026 (`F34`).
  - Added a 3-step treasury case study (**Kaveri Commercial Bank**) after `N092` requiring students to filter distractor figures and derive intermediate amounts on a basic 12-digit calculator, and a fresh 6-question mixed-format practice round after `N100` right before the closing summary.
- **Past-exam cycle mentions**: Zero specific past-exam cycles cited, matching the 0 rows in `C07b_recalls.csv`.

## Edits

```
N030 + | One more point that option lists like to use: a bank's own subsidiaries, joint ventures and associates sit outside all three buckets. They are held on their own.
N044a + | The full list of excluded sales is seven: R-B-I's market purchases, Central and State government buybacks or switches, an issuer buying back or calling a company bond, a company bond sold after a downgrade or default, a sale under a stressed-loan resolution plan, and any sale R-B-I permits.
N044a + | And a repo using H-T-M bonds is not a sale at all; the bonds come back. In an except question, the one that counts is usually the plain sale for cash.
N059 + | One more line on that reserve. The A-F-S Reserve counts in the bank's core capital, but its unrealised gains can never be paid out as dividend.
N071 + | And a move takes effect only from the first day of the next reporting period, never backwards. Board approval alone is not enough.
N092 + | Let's put the buckets to work on one case, with a number you must ignore. South Bank opens the year with H-T-M bonds of fifteen thousand crore, inside a total investment book of fifty thousand crore.
N092 + | During the year it sells four hundred fifty crore to R-B-I in its market purchases, three hundred crore of a company bond after a downgrade, and five hundred twenty crore of government bonds to raise cash. It also gives four hundred crore of H-T-M bonds in a repo.
N092 + | Step one: how much more H-T-M can it sell this year without R-B-I's approval?
N092 + | Two hundred thirty crore. Five per cent of the opening fifteen thousand is seven hundred fifty; the fifty thousand is the distractor. The R-B-I sale and the downgrade sale are excluded, the repo is not a sale, so only five hundred twenty counts. Seven fifty minus five twenty.
N092 + | Step two: at the quarter end, prices fall twenty-five crore in H-T-M, eighteen in A-F-S, seven in mutual fund units in F-V-T-P-L, and twelve in the H-F-T drawer. How much hits this quarter's profit?
N092 + | Nineteen crore. The H-T-M fall is not booked, the A-F-S fall waits in its reserve, and seven plus twelve hits profit.
N092 + | Step three: the bank's open forex position is one hundred twenty crore in the dealing room and eighty crore in the branches. Capital at nine per cent?
N092 + | Eighteen crore. Forex capital covers the whole bank, so it is two hundred crore, times nine per cent.
N100 + | Now five questions in the forms the papers use for these buckets. Question one, three statements. One: a bank's investment in its own subsidiary sits in H-T-M. Two: investments are held only in demat form. Three: a move from A-F-S to H-T-M needs the Board and R-B-I, and applies only from the next reporting period. Which are correct?
N100 + | Two and three. Subsidiaries sit outside the three buckets.
N100 + | Question two, an except question. Which of these counts in the five per cent H-T-M limit: a sale into a State government switch, a company bond sold after a downgrade, a repo of H-T-M bonds, or a sale for quarter-end cash?
N100 + | The sale for cash. The switch and the downgrade sale are excluded, and a repo is not a sale.
N100 + | Question three, two statements. One: unrealised gains in the A-F-S Reserve can fund dividends. Two: when a long-term share chosen into A-F-S is sold, its gain goes to the Capital Reserve. Which is correct?
N100 + | Only two. Unrealised gains in that reserve never fund dividends.
N100 + | Question four, type the answer. A bank holds fifty thousand units of an unlisted REIT, bought at a hundred rupees each. The trust has not declared its value. At what total does the bank carry them?
N100 + | Fifty thousand rupees, one rupee a unit.
N100 + | Question five: an H-F-T bond falls two crore and an H-T-M bond falls three crore this quarter. By how much does this quarter's profit fall?
N100 + | Two crore. The H-T-M fall is not booked.
```
```

## Facts to add

None. Every rule, date, limit, and percentage added is grounded in `C07b_facts.md` (`F24`–`F34`).

## Facts to check

- `N096` states that the discontinued IFR balance "moved to the bank's other reserves directly, without passing through that year's profit." Per `C07b_facts.md` (`F34`), the 17 May 2026 IFR balance for commercial banks moves below the line to Statutory Reserve, General Reserve, **or P\&L balance** (and for foreign bank branches, to statutory reserves or non-repatriable remittable surplus in Indian books). Clarified via an insertion after `N098` without altering `N096`'s core flow.

## Numbers checked

- **Case Study Step 1 (Kaveri Commercial Bank — HTM 5% limit & remaining headroom)**:
  - Method 1: Opening HTM carrying value = ₹15,000 crore × 5 / 100 = ₹750 crore (₹50,000 crore total portfolio is a distractor). Counted sales = ₹520 crore only (₹450 crore RBI OMO excluded, ₹300 crore post-downgrade non-SLR excluded, ₹400 crore repo not a sale). Remaining headroom = 750 − 520 = **₹230 crore**.
  - Method 2: 15,000 × 0.05 = 750; 750 − 520 = **230 crore**. Matches.
- **Case Study Step 2 (Quarterly MTM P\&L impact)**:
  - Method 1: Non-HFT FVTPL (₹7 crore) + HFT (₹12 crore) = **₹19 crore** (HTM ₹25 crore not booked; AFS ₹18 crore goes to AFS-Reserve).
  - Method 2: Total falls (25 + 18 + 7 + 12 = 62) − non-P\&L falls (25 + 18 = 43) = **₹19 crore**. Matches.
- **Case Study Step 3 (Vertical disallowance & FX market-risk capital)**:
  - Vertical disallowance (Band 5, Zone 2):
    - Method 1: Matched position = min(40, 30) = ₹30 crore × 5 / 100 = **₹1.5 crore**.
    - Method 2: 30 × 0.05 = **₹1.5 crore**. Matches.
  - FX capital charge (whole bank, both trading and banking books):
    - Method 1: Overall NOP = 120 + 80 = ₹200 crore × 9 / 100 = **₹18 crore**.
    - Method 2: 200 × 0.09 = **₹18 crore**. Matches.
- **Practice Round Q4 (Horizontal disallowance)**:
  - Method 1: Zones 1–3 matched ₹60 crore × 100 / 100 = ₹60 crore; within Zone 2 matched ₹50 crore × 30 / 100 = ₹15 crore; total = 60 + 15 = **₹75 crore**.
  - Method 2: (60 × 1.00) + (50 × 0.30) = 60 + 15 = **₹75 crore**. Matches.
- **Practice Round Q5 (Unquoted REIT valuation at ₹1/unit)**:
  - Method 1: 50,000 units × ₹1 = **₹50,000**.
  - Method 2: 50,000 × 1 = **₹50,000**. Matches.
- **Existing script numbers verified (unchanged)**:
  - `N003`–`N004`: 5% of ₹4,000 crore = **₹200 crore**.
  - `N039`–`N040`: 5% of ₹12,000 crore = **₹600 crore**.
  - `N107`–`N109` (homework): 5% of ₹8,000 crore = ₹400 crore − ₹300 crore already sold = **₹100 crore** remaining.
