{"id": "B09b", "title": "VaR sums, back-testing and stress tests", "line": "Work four VaR sums on a calculator and separate back-testing from stress.", "video": "AlVLEMWG70c", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Value at Risk (VaR)", "arms": [
      ["Concept and methods", ["Exceedance cut-off, never maximum loss", "Variance-covariance, historical, Monte Carlo", "Kept internal in India, not capital"]],
      ["One-position sums", ["Position × volatility × z-score × √days", "Scale days by √t, confidence by z-ratio", "Always obey a printed z-score"]],
      ["Two-book portfolio", ["√(VaR₁² + VaR₂² + 2ρVaR₁VaR₂)", "Only ρ = +1 adds straight", "Lower ρ earns diversification savings"]],
      ["Back-testing & stress", ["1-day VaR over 250 days", "Green 0–4, Yellow 5–9, Red 10+", "Stress tests tails without probabilities"]]]}}]},
  {"t": "What VaR is and Basel rules", "at": 116, "b": [
    {"p": "Value at Risk (VaR) estimates potential loss over a holding period at a chosen confidence level (RBI 28 Nov 2025 Note: usually **95% to 99%**; repealed 2002 Note)."},
    {"p": "Three parameters: holding period, confidence level, and historical window. Raising confidence or holding period raises VaR."},
    {"key": "Basel 1996 Market Risk Amendment: **99% one-tailed**, **10 trading days**, **at least 1 year (250 trading days)** of data."},
    {"trap": "“99% VaR is the worst possible loss.” No. It is an exceedance cut-off crossed on 1 day in 100, and ignores how deep a breach goes."}]},
  {"t": "VaR stays internal in India", "at": 249, "b": [
    {"p": "Under RBI’s 2025 Note: trading securities are marked to market daily; sensitivity and VaR limits run daily; rates are sourced independently; models are documented, independently validated, and reviewed yearly (RMC policy)."},
    {"p": "For regulatory Pillar 1 market-risk capital, RBI mandates the **Standardised Duration Method**, not internal VaR. RBI’s 21 Sept 2026 Directions (effective 1 April 2027) adopt the **Simplified Standardised Approach**, still keeping VaR internal."},
    {"trap": "“Indian commercial banks use internal VaR for regulatory capital.” No. VaR is strictly an internal risk tool."}]},
  {"t": "Three ways to build VaR", "at": 347, "b": [
    {"head": ["Method", "How it works and limits"], "row": [
      ["Variance-covariance (parametric / correlation)", "Closed formula with volatilities and correlations; fast for linear trades, weak on options and fat tails"],
      ["Historical simulation (non-parametric)", "Replays past 250 days’ moves; handles options; simple weights equally, RiskMetrics uses 0.94 daily decay"],
      ["Monte Carlo simulation", "Draws thousands of random price paths, revalues each; handles options; heavy computing and model risk"]]},
    {"trap": "“Correlation method draws thousands of random paths.” No. Correlation method is another name for **variance-covariance**, not Monte Carlo."}]},
  {"t": "Single-position VaR formula", "at": 589, "b": [
    {"p": "**VaR = Position × daily volatility × z-score × √days**. One-tailed z-scores: **1.65** (1.645) for 95%; **2.33** (2.326) for 99%. Always obey a printed z-score."},
    {"calc": {"t": "₹100 crore bonds, 0.80% volatility, 99%, 1-day", "keys": ["100", "×", "0.8", "%", "×", "2.33", "="], "a": "₹1.864 crore", "note": "Rounded: ₹1.86 crore. 1 crore = 100 lakh."}},
    {"p": "Paise shortcut: ₹98.50 bond, 30 paise SD -> ₹0.30 × 2.33 = ₹0.699; worst valuation = ₹98.50 − ₹0.699 = ₹97.80."},
    {"trap": "Forgetting `%` gives ₹186 crore (bigger than the book); forgetting ÷ 100 on paise inflates VaR 100×."}]},
  {"t": "Scaling days and confidence", "at": 791, "b": [
    {"p": "Scale days by **√t** (assumes independent, identically distributed daily returns). Scale confidence by the **ratio of z-scores**."},
    {"calc": {"t": "10-day VaR from ₹1.864 crore 1-day VaR", "keys": ["10", "√", "×", "1.864", "="], "a": "₹5.8945 crore", "note": "Rounded: ₹5.89 crore."}},
    {"calc": {"t": "Scale 95% VaR ₹3.30 crore to 99%", "keys": ["3.3", "÷", "1.65", "×", "2.33", "="], "a": "₹4.66 crore"}},
    {"trap": "Multiplying 1-day VaR by 10 (₹18.64 crore) or scaling by 99 ÷ 95 (₹3.44 crore) are both wrong."}]},
  {"t": "One full case: returns to VaR", "at": 947, "b": [
    {"p": "4,000 bonds at ₹1,000 each. Five daily returns: +4%, −2%, +2%, 0%, +1%. Find 25-day VaR at 99% (z = 2.33)."},
    {"steps": [
      ["Value & mean", "4,000 × ₹1,000 = ₹40 lakh. Mean = (4 − 2 + 2 + 0 + 1) ÷ 5 = 1%."],
      ["Variance", "Deviations (+3, −3, +1, −1, 0) squared = 9, 9, 1, 1, 0. Sum 20 ÷ 5 = 4."],
      ["Volatility", "√4 = 2% daily standard deviation."],
      ["1-day VaR", "₹40,00,000 × 2% = ₹80,000; × 2.33 = ₹1,86,400."],
      ["25-day VaR", "√25 = 5; 5 × ₹1,86,400 = **₹9,32,000** (₹9.32 lakh)."]]}]},
  {"t": "Combining two books with ρ", "at": 1160, "b": [
    {"p": "**Portfolio VaR = √(VaR₁² + VaR₂² + 2 × ρ × VaR₁ × VaR₂)**. Bonds VaR ₹4 crore, equities ₹3 crore, ρ = +0.50: 4² = 16, 3² = 9, 2 × 0.5 × 4 × 3 = 12."},
    {"calc": {"t": "Combined VaR at ρ = +0.50", "keys": ["16", "+", "9", "+", "12", "=", "√"], "a": "₹6.0828 crore", "note": "Saves ₹0.92 crore vs ₹7 crore undiversified sum."}},
    {"key": "Shortcuts: ρ = +1 adds straight (7, zero saving); ρ = 0 gives √(16+9) = 5; ρ = −1 subtracts (4 − 3 = 1)."}]},
  {"t": "Back-testing traffic lights", "at": 1346, "b": [
    {"p": "Mandatory under RBI’s 2025 Note: checks yesterday’s **1-day VaR** (never 10-day) against both **hypothetical (clean)** and **actual (dirty)** P&L (higher exceptions govern), quarterly over **250 trading days** at 99% (expected: 2.5)."},
    {"head": ["Zone", "Exceptions (250d)", "Plus factor (base 3)"], "row": [
      ["Green", "0 to 4", "0 (multiplier 3)"],
      ["Yellow (Amber)", "5 to 9", "0.40, 0.50, 0.65, 0.75, 0.85"],
      ["Red", "10 or more", "+1 (multiplier 4); supervisor acts"]]},
    {"p": "Four causes: broken integrity (worst), poor precision, bad luck / regime shift, intraday losses."}]},
  {"t": "FRTB and stress testing", "at": 1472, "b": [
    {"p": "Globally, Fundamental Review of the Trading Book (FRTB) replaced 99% VaR with **97.5% Expected Shortfall** (averages losses past the cut-off)."},
    {"head": ["Stress technique", "What it does"], "row": [
      ["Sensitivity analysis", "Shocks one market factor at a time"],
      ["Scenario analysis", "Shocks several factors together (historical or hypothetical)"],
      ["Reverse stress testing", "Starts from survival-threatening failure and works backwards"]]},
    {"p": "Frequencies: 2025 Note = **preferably quarterly**; Capital Adequacy Annex 4 ICAAP = **at least half-yearly** (annual review). Main limit: **no probabilities** (except Extreme Value Theory)."}]},
  {"t": "Your turn: six questions", "at": 1644, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "2,000 shares at ₹400 each, 1.5% daily volatility, 99% confidence (z = 2.33). Find 16-day VaR in rupees.",
      "A ₹20 crore book has 1% daily volatility and a printed z = 2 for 95%. Find 9-day VaR in lakh.",
      "A bond trades at ₹102.50 with a 1-SD daily move of 40 paise. Find 1-day VaR at 95% (z = 1.65).",
      "Over 250 days at 99%, a model has 7 exceptions. Which traffic-light zone and plus factor?",
      "Two desks have standalone VaRs of ₹6 crore and ₹8 crore with ρ = −1. Find combined VaR.",
      "Which VaR method uses a 0.94 daily decay factor to weight recent shocks more heavily?"]}]},
  {"t": "The answers, with the reason", "at": 1644, "b": [
    {"ask": [
      "**₹1,11,840.** Position ₹8,00,000 × 1.5% = ₹12,000; × 2.33 = ₹27,960; × √16 (4) = ₹1,11,840.",
      "**₹120 lakh.** Obey printed z = 2: 20 × 1% × 2 × √9 (3) = ₹1.20 crore = ₹120 lakh.",
      "**₹0.66 (66 paise).** ₹0.40 × 1.65 = ₹0.66; the ₹102.50 price cancels out.",
      "**Yellow zone; plus factor 0.65.** 5 to 9 is Yellow (0.40 at 5, 0.50 at 6, 0.65 at 7).",
      "**₹2 crore.** At ρ = −1, books offset directly: 8 − 6 = ₹2 crore.",
      "**RiskMetrics (weighted historical simulation).** Exponentially declining weights with 0.94 decay."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1926, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Basel 1996 internal VaR standards?", "99% one-tailed, 10 days, at least 250 trading days"],
      ["Indian regulatory capital uses VaR?", "No: Standardised Duration (Simplified Standardised from Apr 2027)"],
      ["Z-scores for 95% and 99%?", "1.65 (1.645) and 2.33 (2.326); obey printed z"],
      ["Scale 1-day VaR to t days?", "Multiply by √t, never by t"],
      ["Scale VaR across confidence?", "Multiply by ratio of z-scores, not percentages"],
      ["Two-book VaR when ρ = +1 or −1?", "+1: VaR₁ + VaR₂; −1: |VaR₁ − VaR₂|"],
      ["Back-testing horizon and window?", "1-day VaR over 250 days (clean and dirty P&L)"],
      ["Traffic-light zones?", "Green 0–4 (0), Yellow 5–9 (0.40–0.85), Red 10+ (+1)"],
      ["FRTB replacement for 99% VaR?", "Expected Shortfall at 97.5%"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
