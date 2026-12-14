# B09b · Numericals (c1, 2026-11-26)
All names, positions, volatilities, correlations, and amounts are illustrative. Verified in Python via two independent methods (exact Decimal arithmetic and simulated 12-digit IIBF basic calculator key presses: + − × ÷ % √, no scientific keys); both methods match to 4 decimals. Rates/factors shown to 4 decimals; rupee amounts rounded to 2 decimals.


Formulas used (from B09b_fact_sheet):


* Single-position parametric VaR: VaR = Position × σ × z × √t [F20]
* One-tailed normal z-scores: 95% → z = 1.65 (1.645), 99% → z = 2.33 (2.326) [F21]
* Time scaling: VaR(t) = VaR(1-day) × √t [F22]
* Confidence scaling: VaR_new = VaR_old × (z_new ÷ z_old) [F23]
* Two-position portfolio VaR: VaR_p = √(VaR₁² + VaR₂² + 2 × ρ × VaR₁ × VaR₂); Diversification benefit = (VaR₁ + VaR₂) − VaR_p [F24]
Sum 1 · One-day 99% VaR (worked in full, N046–N050)
* Data (illustrative): Bond position = ₹100 crore; daily volatility (σ) = 0.80% (0.0080); confidence level = 99% (z = 2.33, one-tailed); holding period t = 1 day.
* Method 1 (Calculator key presses): 100 × 0.8 % × 2.33 = → 1.8640 → ₹1.86 crore (₹186.40 lakh).
* Method 2 (Independent check — 1-σ rupee move first): 1-day 1-σ loss = 100 × 0.0080 = ₹0.8000 crore; multiply by z = 2.33 → 0.8000 × 2.33 = 1.8640 → ₹1.86 crore. Both match.
* Common wrong answer: Forgetting % (100 × 0.8 × 2.33 = ₹186.40 crore, larger than the portfolio) or using 95% z = 1.65 (₹1.32 crore).
Sum 2 · Ten-day 99% VaR from 1-day VaR (faded, N051–N055)
* Data (illustrative): 1-day 99% VaR = ₹1.8640 crore; holding period t = 10 days.
* Method 1 (Calculator key presses): 10 √ × 1.864 = → 3.16227766 × 1.864 = 5.8945 → ₹5.89 crore.
* Method 2 (Independent check — full formula from scratch): 100 × 0.0080 × 2.33 × √10 = 1.8640 × 3.16227766 = 5.89448556 → ₹5.89 crore. Both match.
* Common wrong answer (trap): Multiplying by 10 instead of √10 → 1.864 × 10 = ₹18.64 crore.
Sum 3 · Confidence level change: 95% to 99% (Your turn, N057–N061)
* Data (illustrative): 1-day 95% VaR (z = 1.65) = ₹3.30 crore. Find 1-day 99% VaR (z = 2.33).
* Method 1 (Calculator key presses — find 1-σ rupee move first): 3.3 ÷ 1.65 × 2.33 = → 2.0000 × 2.33 = 4.6600 → ₹4.66 crore.
* Method 2 (Independent check — z-ratio multiplier): z_ratio = 2.33 ÷ 1.65 = 1.41212121; 3.30 × 1.41212121 = 4.6600 → ₹4.66 crore. Both match.
* Common wrong answer (trap): Scaling by confidence percentages (3.30 × 99 ÷ 95 = ₹3.44 crore).
Sum 4 · Two-position portfolio VaR with correlation (N068–N078)
* Data (illustrative): Bond book 1-day VaR (VaR₁) = ₹4.00 crore; Equity book 1-day VaR (VaR₂) = ₹3.00 crore; correlation (ρ) = +0.50.
* Method 1 (Calculator key presses — three subtotals):
   * 4 × 4 = → 16
   * 3 × 3 = → 9
   * 2 × 0.5 × 4 × 3 = → 12
   * 16 + 9 + 12 = √ → √37 = 6.0828 → ₹6.08 crore.
   * Undiversified VaR (ρ = +1): 4 + 3 = ₹7.00 crore.
   * Diversification benefit: 7 − 6.0828 = ₹0.92 crore (exact 0.9172).
* Method 2 (Independent check — exact Decimal algebraic verification): VaR₁² + VaR₂² + 2ρ·VaR₁·VaR₂ = 16 + 9 + 2(0.5)(12) = 37; Decimal(37).sqrt() = 6.08276253 → ₹6.08 crore. Both match.
* Boundary checks (N077–N078):
   * ρ = 0: √(16 + 9) = √25 = ₹5.00 crore (diversification benefit = ₹2.00 crore).
   * ρ = −1: √(16 + 9 − 24) = √1 = |4 − 3| = ₹1.00 crore (diversification benefit = ₹6.00 crore).
|---|
Homework sum (N112)
   * Data (illustrative): Bond position = ₹50 crore; daily volatility = 1.00%; confidence = 99% (z = 2.33). Find 1-day VaR and 4-day VaR.
   * 1-day VaR: 50 × 1 % × 2.33 = 1.1650 → ₹1.17 crore (exact ₹1.165 crore).
   * 4-day VaR: 4 √ × 1.165 = → 2 × 1.165 = 2.3300 → ₹2.33 crore.
   * Method 2 check: 50 × 0.01 × 2.33 × 2 = 2.3300 → ₹2.33 crore. Both match.
Practice numericals (in B09b_practice)
   * Practice Q6 (1-day & 9-day 95% VaR): Position = ₹200 crore; σ = 0.50%; 95% (z = 1.65).
   * 1-day VaR: 200 × 0.5 % × 1.65 = ₹1.65 crore.
   * 9-day VaR: 9 √ × 1.65 = → 3 × 1.65 = ₹4.95 crore.
   * Method 2 check: 200 × 0.005 × 1.65 × 3 = 4.9500 → ₹4.95 crore. Both match.
   * Practice Q7 (Two-position VaR, zero correlation): VaR₁ = ₹6 crore, VaR₂ = ₹8 crore, ρ = 0.
   * Calculator: 6 × 6 = 36; 8 × 8 = 64; 36 + 64 = 100 √ → ₹10.00 crore.
   * Diversification benefit: (6 + 8) − 10 = ₹4.00 crore.
   * Method 2 check: √(36 + 64 + 0) = 10.0000 → ₹10.00 crore. Both match.