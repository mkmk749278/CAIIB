# B09b · Map Nodes (Module B Mind Map)
Nodes added by Lesson B09b (VaR, back-testing and stress tests: the sums) under the Market Risk branch, in exact order of appearance in B09b_script_class, matching module_B.md plan (VaR, back-testing, stress).


1. VaR: meaning & limits (Ch 1, N025)
   * Exceedance threshold (not worst loss); 95%–99% confidence (RBI 2025 Guidance Note)
   * Daily MTM & VaR; independent pricing; independent validation; annual assumption review
   * India regulatory status: Standardised Duration Method (31 Dec 2026) → SSA (1 Apr 2027); no IMA/VaR for capital
2. Three VaR methods (Ch 1, N033)
   * Variance–Covariance (parametric; assumes normality & linearity)
   * Historical Simulation (non-parametric; simple equal weights vs hybrid/EWMA declining weights)
   * Monte Carlo Simulation (random paths; handles options; high computing cost & model risk)
3. Single-position VaR sums (Ch 2, N066)
   * Formula: VaR = Position × σ × z × √t
   * One-tailed z-scores: 95% = 1.65; 99% = 2.33
   * Scaling rules: days by √t (not t); confidence by z_new ÷ z_old (not % ratio)
4. Two-position VaR & correlation (Ch 3, N083)
   * Formula: VaR_p = √(VaR₁² + VaR₂² + 2ρ·VaR₁·VaR₂)
   * Boundary cases: ρ = +1 (sum, zero benefit), ρ = 0 (Pythagorean), ρ = −1 (|VaR₁ − VaR₂|)
|---|* Diversification benefit = (VaR₁ + VaR₂) − VaR_p
   5. Back-testing & traffic lights (Ch 4, N092)
   * 1-day VaR vs hypothetical ("clean") & actual P&L; quarterly over 250 trading days (99%)
   * Basel 1996 zones: Green (0–4, +0.00), Yellow (5–9, +0.40 to +0.85), Red (10+, +1.00 → multiplier 4)
   * Global FRTB shift: Expected Shortfall at 97.5%
   6. Stress tests vs VaR (Ch 4, N100)
   * Severe-but-plausible forward-looking shocks: Sensitivity, Scenario, Reverse stress testing
   * RBI cadence: preferably quarterly (2025 Guidance Note); at least half-yearly & annual review (2025 CA Directions Annex IV)
   * Qualities (relevant, regime shifts, illiquidity, market–credit link) & main limit (no probabilities)