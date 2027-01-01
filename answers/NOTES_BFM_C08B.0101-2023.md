{"id": "C08b", "title": "FRAs, Interest Rate Swaps & Currency Swaps", "line": "Price FRAs, IRS and FX swap funding, and pick the right side.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "FRAs, IRS & currency swaps", "arms": [
      ["FRA and IRS", ["FRA locks 1 period; paid upfront, discounted", "IRS spans many periods; no notional moves", "Buyer pays fixed; seller receives fixed"]],
      ["FBIL & swap rules", ["Overnight MIBOR 3-hr window, 12:45 PM", "Modified MIFOR: hedging only for everyone", "Report rupee swaps to CCIL in 30 min"]],
      ["ALM decision grid", ["Fear rising rates: pay fixed, receive floating", "Fear falling rates: receive fixed, pay floating", "Short IRF to hedge fixed bond book"]],
      ["Currency & FX swaps", ["POS (principal), COS (coupons), or both", "FX swap: principal only on near & far legs", "No swapping Tier 1/2 rupee bonds to FX"]]]}}]},
  {"t": "FRA and IRS: buyer pays fixed", "at": 76, "b": [
    {"p": "A **Forward Rate Agreement (FRA)** is a cash-settled over-the-counter (OTC) contract locking a rate for **one** future period (a 3×6 FRA locks a 3-month rate starting in 3 months). An **Interest Rate Swap (IRS)** covers many periods in a row."},
    {"sides": [["Buyer (FRA or IRS)", "Pays fixed", "Receives floating; gains when rates rise."], ["Seller (FRA or IRS)", "Receives fixed", "Pays floating; gains when rates fall."]]},
    {"key": "In an IRS, notional principal is never exchanged; only the net interest difference moves."}]},
  {"t": "IRS settlement sum", "at": 138, "b": [
    {"p": "Bank A enters a ₹50 crore IRS, paying 6.40% fixed. Floating resets at 7.10% for 182 days. Floating is higher by 0.70%, so Bank B pays Bank A."},
    {"calc": {"t": "Net interest paid by Bank B (182 days)", "keys": ["500000000", "×", "0.007", "×", "182", "÷", "365", "="], "a": "₹17,45,205.48", "note": "On ₹40 cr, 6.60% fixed vs 6.10% floating (182 days): Bank A pays ₹9,97,260.27."}},
    {"trap": "Forgetting the day-count fraction (182 ÷ 365) gives a full-year figure instead of the period payout."}]},
  {"t": "FRA payoff: discount upfront", "at": 220, "b": [
    {"p": "An FRA settles at the **start** of the forward period, so discount the gross difference back to day 1. Example: ₹20 crore 3×6 FRA (91 days), fixed 6.50%, reference 7.30% (gap 0.80%)."},
    {"calc": {"t": "Step 1: gross difference", "keys": ["200000000", "×", "0.008", "×", "91", "÷", "365", "="], "a": "₹3,98,904.11"}},
    {"calc": {"t": "Step 2: discount at 7.30% (factor 1.0182)", "keys": ["398904.11", "÷", "1.0182", "="], "a": "₹3,91,773.83", "note": "Seller pays buyer. Factor = 1 + (0.073 × 91 ÷ 365)."}},
    {"trap": "Stopping at ₹3,98,904 without discounting is the classic FRA trap."}]},
  {"t": "OIS, FBIL & MIBOR rules", "at": 287, "b": [
    {"p": "A **basis swap** exchanges two floating rates in the same currency. An **Overnight Indexed Swap (OIS)** swaps fixed against daily compounded **Overnight MIBOR** (Mumbai Interbank Outright Rate) or **SORR** (Secured Overnight Rupee Rate, from repo trades), published by **FBIL** (Financial Benchmarks India)."},
    {"head": ["Benchmark", "Current rule"], "row": [
      ["Overnight MIBOR", "Since 4 Aug 2025: first 3 hours of call trades, published 12:45 PM"],
      ["Old LIBOR MIFOR", "Stopped after 30 June 2023; only Modified MIFOR is live"],
      ["SORR", "FBIL secured overnight repo rate with its own OIS"]]},
    {"trap": "Old 9:50 AM exchange-polled MIBOR and the 9–10 AM 1-hour window are both gone."}]},
  {"t": "Who may trade & CCIL reporting", "at": 357, "b": [
    {"p": "**Market-makers** (scheduled banks, Primary Dealers, upper-layer NBFCs, 5 All India Financial Institutions) need no underlying risk and may **warehouse** swaps on their own books."},
    {"head": ["User / Rule", "Permission"], "row": [
      ["Retail users (incl. corporates)", "May enter MIBOR or SORR swaps for hedging only"],
      ["Non-retail (e.g. ≥ ₹500 cr net worth)", "No purpose limit on MIBOR or SORR swaps"],
      ["Modified MIFOR swaps", "Hedging only for everyone (carries FX risk)"],
      ["Reporting to CCIL", "Standard rupee rate swaps reported within 30 minutes"]]},
    {"trap": "“Only banks can use MIBOR swaps, never corporates.” False. Any resident corporate can hedge with MIBOR OIS."}]},
  {"t": "ALM decision grid: which side?", "at": 460, "b": [
    {"p": "Match **position × rate view** to pick your swap side in Asset Liability Management (ALM)."},
    {"sides": [["Fear rising rates", "Pay fixed, receive floating", "Negative repricing gap, floating deposits, or fixed bond book (or short IRF)."], ["Fear falling rates", "Receive fixed, pay floating", "Positive repricing gap, floating loans, or fixed liabilities."]]},
    {"p": "Use **IRS** for many gaps, **FRA/IRF** for one gap, and a **currency swap** for FX mismatch (under Top Management policy, never exceeding underlying value or maturity)."},
    {"trap": "Receiving fixed when rates rise doubles your pain on floating deposits."}]},
  {"t": "Currency swaps & five types", "at": 612, "b": [
    {"p": "Unlike an IRS, a full **currency swap** usually exchanges principal at start and maturity. Five swap types exist: Interest Rate, Currency, Basis, Zero-Coupon (one fixed lump sum at maturity), and Equity."},
    {"head": ["Currency swap type", "What it hedges"], "row": [
      ["Principal-Only Swap (POS)", "Only final principal currency risk; coupon stays open"],
      ["Coupon-Only Swap (COS)", "Only periodic interest; principal stays open"],
      ["Full cross-currency swap", "Both principal and interest-rate risk"]]},
    {"key": "Retail firms need a natural hedge to swap a rupee loan to FX; banks cannot swap Tier 1 or Tier 2 rupee bonds to floating FX."}]},
  {"t": "FX swap funding: near & far", "at": 711, "b": [
    {"p": "An **FX swap** exchanges **principal only** on two legs: near (now) and far (reversed later). Name it by the dollar leg first: **sell-buy** sells USD now for INR and buys back forward; **buy-sell** does the reverse."},
    {"p": "Borrow USD 1M at 4.50% for 90 days. Sell spot at ₹85 (raises ₹8.50 cr). Interest = USD 11,096; buy USD 1,011,096 forward at ₹85.45 (outflow ≈ ₹8,63,98,000; cost ≈ ₹13,98,000)."},
    {"calc": {"t": "Annualised rupee borrowing cost", "keys": ["1398000", "÷", "85000000", "×", "365", "÷", "90", "×", "100", "="], "a": "6.67%", "note": "Check: 4.50% USD rate + ~2.15% forward premium ≈ 6.65%."}}]},
  {"t": "Worked case: Coastal Bank IRS", "at": 875, "b": [
    {"p": "Coastal Bank holds ₹150 crore of 5-year fixed loans earning 9.20%, funded by 6-month floating deposits. Expecting hikes, it enters a ₹150 crore IRS at 7.10% fixed (Actual/365). After 180 days, benchmark fixes at 7.60%."},
    {"steps": [
      ["Swap side", "**Pay fixed, receive floating** (negative gap hurt by rising rates)."],
      ["Net settlement", "150 cr × 0.005 × 180 ÷ 365 = **₹36,98,630.14** (counterparty pays Coastal Bank)."],
      ["Locked spread", "9.20% − 7.10% = **2.10%**; ₹150 crore notional never moves."]]}]},
  {"t": "Your turn: five questions", "at": 1018, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Three statements: (1) rupee IRS exchanges notional at maturity; (2) OIS settles against a daily compounded overnight rate; (3) any resident company may use MIBOR OIS to hedge. Which are correct?",
      "Spare INR for 15 days can earn 5%. Bank buys USD spot at ₹80, invests abroad at 2.80%, sells 15-day forward at ₹80.12. Find net annual gain (%).",
      "In a 90-day sell-buy USD-INR swap, what happens on each leg?",
      "Bank X is swap seller at 6.80% fixed on ₹25 crore for 182 days. Floating resets at 7.20%. Who pays, and how much?",
      "Spot the false statement: (1) banks cannot swap Tier 2 rupee bonds to floating FX; (2) standard rupee swaps report to CCIL within 30 minutes; (3) retail firms may swap a rupee loan to FX without a natural hedge."]}]},
  {"t": "The answers, with the reason", "at": 1018, "b": [
    {"ask": [
      "**2 and 3 only.** Notional principal never moves in a rupee IRS.",
      "**1.45%.** Forward premium = (0.12 ÷ 80) × (365 ÷ 15) × 100 = 3.65%; 3.65% + 2.80% − 5.00% = 1.45%.",
      "**Near leg sells USD for INR now; far leg buys USD back on day 90.**",
      "**Bank X pays ₹4,98,630.14.** Seller receives fixed and pays floating (+0.40%): 25 cr × 0.004 × 182 ÷ 365.",
      "**Statement 3 is false.** Retail firms need a natural hedge (such as dollar income)."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1190, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Swap / FRA buyer pays which leg?", "Fixed rate"],
      ["Why discount an FRA payoff?", "Settles upfront at start of forward period"],
      ["Overnight MIBOR window & time?", "First 3 hours of call; 12:45 PM (since 4 Aug 2025)"],
      ["Modified MIFOR purpose rule?", "Hedging only for everyone"],
      ["Rupee swap reporting to CCIL?", "Within 30 minutes"],
      ["Fear rising rates vs falling rates?", "Rising: pay fixed; falling: receive fixed"],
      ["Hedge only final FX principal?", "Principal-Only Swap (POS)"],
      ["Does an FX swap pay coupons?", "No, principal only on near and far legs"],
      ["Can banks swap Tier 1/2 bonds to FX?", "No, barred by RBI"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
