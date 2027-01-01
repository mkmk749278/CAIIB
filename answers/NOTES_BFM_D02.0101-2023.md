{"id": "D02", "title": "When a loan turns NPA: SMA, rules & ageing", "line": "Classify any loan, date SMA and NPA flags, and apply income rules.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "From missed payment to NPA", "arms": [
      ["90-day & income", ["Overdue > 90 days; borrower-wise", "NPA income on cash basis only", "SNFA: no old interest from 1 Oct 2026"]],
      ["SMA & CRILC", ["Count exact 30-day blocks at day-end", "CC/OD skips SMA-0; starts at SMA-1", "CRILC ≥ ₹5 crore monthly & Fridays"]],
      ["Special cases", ["Short crop 2 seasons; long crop 1", "CC out of order: 3 daily tests", "Card > 90 days; full arrears for upgrade"]],
      ["Ageing & erosion", ["Sub-standard ≤ 12m, then D1, D2, D3", "< 50% security → Doubtful; < 10% loan → Loss", "ECL starts 1 April 2027"]]]}}]},
  {"t": "90-day & borrower-wise rule", "at": 123, "b": [
    {"p": "Following the **Narasimham Committee (1991)** (replacing the 8-grade Health Code), bad loans follow **record of recovery**, never security or guarantor wealth. An **NPA** (Non-Performing Asset, including leased assets) stops generating income."},
    {"p": "Term loans, discounted bills, and unpaid derivative receivables turn NPA when principal or interest stays overdue **> 90 days** from due date (under a sanctioned moratorium, interest falls due when moratorium ends). Classification is **borrower-wise**: all loans and bonds of that borrower turn NPA."},
    {"trap": "There is no old quarter-end test anymore; count overdue days straight from the due date."}]},
  {"t": "Exemptions & guarantees", "at": 219, "b": [
    {"head": ["Facility / Case", "Rule"], "row": [
      ["Bills discounted under LC", "Facility-wise if issuing bank assures payment"],
      ["Village societies (re-lending)", "Facility-wise (not borrower-wise)"],
      ["Loans vs TD, NSC, KVP, LIC", "Exempt from NPA if adequate margin exists"],
      ["Central Govt guarantee", "Out of NPA until Govt refuses; State guarantee = normal 90 days"],
      ["Consortium loans", "Each bank goes by money it actually received"]]},
    {"trap": "Loans against **gold ornaments** or **Government bonds** are **not** exempt, even with full margin."}]},
  {"t": "Income recognition & SNFA", "at": 293, "b": [
    {"p": "Standard loans book interest on **accrual**; NPAs (and Central Govt-guaranteed loans past 90 days) book interest only on **cash receipt**. On turning NPA, reverse **all** booked uncollected interest (not just last year’s) and fees; exception: capitalised moratorium interest need not be reversed."},
    {"p": "Note future NPA interest in a **Memorandum account** (outside income and advances). Paying interest via a fresh loan (**evergreening**) never counts."},
    {"key": "From 1 Oct 2026, SNFA (land/building taken in settlement): cannot book old unpaid interest; reverse earlier booked interest by 30 Sep 2027; cash goes to other income."}]},
  {"t": "SMA buckets & day-end count", "at": 454, "b": [
    {"p": "Special Mention Account (**SMA**) flags trigger automatically at **day-end** for all loan sizes (except crop-season farm loans). Count exact 30-day blocks, never calendar months."},
    {"head": ["Bucket", "Term loan", "CC / OD"], "row": [
      ["SMA-0", "Up to 30 days", "None (skipped)"],
      ["SMA-1", "31 to 60 days", "> 30 days above limit/DP"],
      ["SMA-2", "61 to 90 days", "> 60 days above limit/DP"]]},
    {"p": "Example (due 31 Mar): SMA-1 on **30 Apr** (30d), SMA-2 on **30 May** (60d), NPA on **29 Jun** (90d)."},
    {"trap": "Adding 3 calendar months gives 30 June (91 days), which is 1 day late."}]},
  {"t": "CRILC reporting rules", "at": 599, "b": [
    {"p": "**CRILC** (Central Repository of Information on Large Credits) is RBI’s shared database of large borrowers."},
    {"head": ["Report", "Threshold & timing"], "row": [
      ["Monthly SMA report", "Every borrower with ≥ ₹5 crore total exposure"],
      ["Weekly default report", "Every Friday (or preceding working day if holiday)"]]},
    {"trap": "A ₹3 crore loan is still SMA-2 in the bank’s books; only CRILC reporting starts at ₹5 crore."}]},
  {"t": "Farm loans: crop-season clock", "at": 676, "b": [
    {"p": "A crop season (time up to harvest) is fixed by **SLBC** (State Level Bankers’ Committee). Count from the **harvest due date**, never from the loan date."},
    {"sides": [["Season ≤ 1 year (e.g. paddy)", "Short-duration crop", "NPA after **2 crop seasons** overdue (due 1 Jun 2024 → NPA 1 Jun 2026)."], ["Season > 1 year (e.g. sugarcane)", "Long-duration crop", "NPA after **1 crop season** overdue (e.g. 18 months after due date)."]]},
    {"key": "Applies to individual farmers, SHGs, JLGs, and corporate/FPO farmers up to ₹4 crore; others follow 90 days."}]},
  {"t": "Cash credit: out of order tests", "at": 768, "b": [
    {"p": "Real ceiling = lower of limit and drawing power (**DP**). Checked at **every day-end** looking back 90 days (not balance-sheet date), for all CC/OD (even personal OD). **Out of order** if any one of 3 tests hits:"},
    {"head": ["Test / Trigger", "NPA condition"], "row": [
      ["Test 1: Excess", "Balance continuously above limit/DP for 90 days"],
      ["Test 2: No credits", "Zero credits for 90 consecutive days"],
      ["Test 3: Low credits", "90-day credits < interest debited in those 90 days"],
      ["Stock statement", "> 3 months old = irregular; 90 days on it → NPA"],
      ["Unreviewed limit", "Annual or ad hoc limit unreviewed > 180 days → NPA"]]},
    {"key": "A brief temporary excess or short delay alone does not make an account NPA."}]},
  {"t": "Credit cards & NPA upgrades", "at": 876, "b": [
    {"p": "**Credit card**: turns NPA if minimum amount due stays unpaid **> 90 days** from due date. Bureau reporting and late fees wait until **> 3 days** overdue, but the 90-day clock still starts on the due date."},
    {"p": "**Upgrade to standard**: borrower must clear **all** overdue interest and principal across **every** facility. Once every rupee is paid, upgrade is **immediate** (no waiting period)."},
    {"trap": "Partial payment or a technical write-off never upgrades the remaining balance."}]},
  {"t": "NPA ageing, erosion & ECL", "at": 1017, "b": [
    {"p": "Shelves: **Sub-standard** (≤ 12 months NPA), **Doubtful** (D1 ≤ 1 yr, D2 1–3 yrs, D3 > 3 yrs), **Loss** (loss identified, not written off). **ECL** (Expected Credit Loss, issued 27 Apr 2026) starts **1 April 2027** (3 stages: healthy, > 30d risk up, NPA)."},
    {"calc": {"t": "Security erosion: ₹100L NPA, last assessed ₹80L, now ₹35L", "keys": ["35", "÷", "80", "="], "a": "0.4375 (43.75%)", "note": "< 50% of last assessed → straight to Doubtful. If ₹4L on ₹50L loan (8% < 10%) → straight to Loss."}},
    {"trap": "Check the denominator: **50%** divides by last assessed value; **10%** divides by loan outstanding."}]},
  {"t": "Worked case: Guntur branch", "at": 1260, "b": [
    {"p": "Review date: 31 Dec 2026. Three accounts at South Bank:"},
    {"steps": [
      ["₹4 cr term loan (due 30 Jun)", "SMA-1 **30 Jul**, SMA-2 **29 Aug**, NPA **28 Sep** (Jul/Aug have 31d). Under ₹5 cr, so no CRILC unless total exposure ≥ ₹5 cr."],
      ["Trader CC (DP ₹35L, bal ₹32L)", "90d interest ₹96,000 vs credits ₹78,000 (shortfall ₹18,000) → **NPA** (test 3)."],
      ["Same trader’s other facilities", "Regular ₹15L car loan turns **NPA** (borrower-wise); ₹25L LC-backed bill (issuing bank assured) stays **standard**."]]}]},
  {"t": "Your turn: five questions", "at": 1392, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Fill in the blank: SMA-2 runs from day ___ to day 90.",
      "Three statements: (1) LC bills stay standard if any reputable bank confirms them; (2) Central Govt guarantee delays NPA until refused, but income is cash-only past 90d; (3) in a consortium, if lead bank withholds a member’s share, that member marks NPA. Which are true?",
      "Odd one out (judged facility-wise, not borrower-wise): car loan, village society farm re-lending loan, gold loan, or cash credit?",
      "A project loan has an 18-month interest moratorium with capitalised interest. When does interest fall due, and is capitalised interest reversed if it later turns NPA?",
      "An NPA owes ₹12L principal + ₹3L interest, pays ₹10L, and ₹5L is technically written off. Can it upgrade? And can a bank book ₹2L old unpaid interest when taking over an SNFA?"]}]},
  {"t": "The answers, with the reason", "at": 1392, "b": [
    {"ask": [
      "**61.** SMA-1 is 31–60; SMA-2 starts on day 61.",
      "**2 and 3 only.** LC shelter requires the **issuing bank’s** assurance, not any bank’s.",
      "**Village society loan.** Loans to village societies for re-lending to farmers are classified facility-wise.",
      "**When the moratorium ends; no.** Capitalised moratorium interest is not reversed on turning NPA.",
      "**No to both.** Upgrade needs all arrears paid (write-off does not count); from 1 Oct 2026, old unpaid interest is never booked on SNFA takeover."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1542, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["NPA basis & classification level?", "Record of recovery; borrower-wise"],
      ["Exempt vs non-exempt collaterals?", "TD/NSC/KVP/LIC exempt; gold & G-secs NOT"],
      ["SMA-0 for cash credit / OD?", "None; starts at SMA-1 (> 30 days)"],
      ["CRILC threshold & weekly day?", "≥ ₹5 crore; every Friday"],
      ["Short vs long crop NPA seasons?", "Short: 2 seasons; Long: 1 season"],
      ["Stock statement & unreviewed limit?", "Stock > 3m (+90d); unreviewed > 180d"],
      ["Security erosion jump thresholds?", "< 50% assessed → Doubtful; < 10% loan → Loss"],
      ["SNFA effective date & reversal?", "1 Oct 2026; reverse prior interest by 30 Sep 2027"],
      ["ECL effective date?", "1 April 2027 (after 31 Dec 2026 cut-off)"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
