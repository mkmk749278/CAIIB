# B04 · Numericals (c1, 2026-11-26)
All names, amounts, and parameters are illustrative. Basic 8-function IIBF calculator only (+ − × ÷ % √, 12 digits, no scientific keys). Every sum is verified two independent ways in Python (Decimal and step-by-step calculator key presses) and both match.
Regulatory Rules Framework
* Volatility scaling (from B03 homework): $\sigma_t = \sigma_{\text{daily}} \times \sqrt{t}$
* 1996 Market Risk Amendment VaR capital charge [F17]: $\text{Capital} = \max(\text{Previous day's VaR}, k \times \text{60-day average daily VaR})$, where $k = 3 + \text{plus factor}$ ($\text{plus factor} \in [0, 1]$, so $k \in [3, 4]$).
* Basel I capital composition caps [F11, F12]: Minimum total CRAR = 8% of RWAs; Tier 1 $\ge$ 4% of RWAs ($\ge$ 50% of total); Tier 2 $\le$ 100% of Tier 1; subordinated term debt $\le$ 50% of Tier 1.


________________


Warm-up · B03 homework (N002–N003)
* Data: Daily volatility $\sigma = 1%$; horizon $t = 25$ trading days.
* Method 1 (calculator key presses): 25 √ × 1 = → 5% (5.00%).
* Method 2 (variance route): daily variance = $1^2 = 1$; 25-day variance = $1 \times 25 = 25$; 25-day SD = $\sqrt{25} = 5%$.
* Both match: 5.00% = 5.00%.
* Common trap: multiplying $1 \times 25 = 25%$ (forgetting the square root).


________________


Q1 · 1996 Market Risk Amendment VaR capital charge (N047–N049)
* Data: Previous day's 10-day 99% VaR = ₹24 crore; 60-day average daily VaR = ₹9 crore; supervisory base multiplier = 3; back-testing plus factor = 0.2 (so $k = 3 + 0.2 = 3.2$).
* Method 1 (calculator key presses):
   1. 3 + 0.2 = → 3.2
   2. 9 × 3.2 = → ₹28.80 crore
   3. Compare ₹28.80 crore vs ₹24.00 crore → higher = ₹28.80 crore.
* Method 2 (split base + plus factor):
   1. Base charge = $9 \times 3 = \text{₹27.00 crore}$
   2. Plus-factor add-on = $9 \times 0.2 = \text{₹1.80 crore}$
   3. Sum = $27 + 1.8 = \text{₹28.80 crore} > \text{₹24.00 crore} \rightarrow \text{₹28.80 crore}$.
* Both match: ₹28.80 crore = ₹28.80 crore.
* Common trap: taking the lower of the two numbers (₹24 crore) or forgetting the plus factor ($9 \times 3 = \text{₹27 crore}$).


________________


Homework · 1996 Market Risk Amendment VaR sum (N104)
* Data: Previous day's VaR = ₹20 crore; 60-day average daily VaR = ₹6 crore; multiplier $k = 3.5$.
* Method 1 (calculator key presses):
   1. 6 × 3.5 = → ₹21.00 crore
   2. Compare ₹21.00 crore vs ₹20.00 crore → higher = ₹21.00 crore.
* Method 2 (split base + plus factor):
   1. $6 \times 3 = \text{₹18.00 crore}$; $6 \times 0.5 = \text{₹3.00 crore}$; $18 + 3 = \text{₹21.00 crore} > \text{₹20.00 crore} \rightarrow \text{₹21.00 crore}$.
* Both match: ₹21.00 crore = ₹21.00 crore.


________________


Practice sum · Basel I Tier 1 / Tier 2 subordinated term debt cap (Practice Q8)
* Data: RWAs = ₹1,000 crore; Tier 1 capital = ₹50 crore; subordinated term debt = ₹30 crore (no other Tier 2 items).
* Method 1 (calculator key presses):
   1. Minimum required total capital = 1000 × 8 % = → ₹80.00 crore (Tier 1 floor = 1000 × 4 % = ₹40.00 crore; met since ₹50 crore $\ge$ ₹40 crore).
   2. Subordinated term debt cap = 50 × 50 % = → ₹25.00 crore (so ₹5.00 crore of the ₹30 crore is excluded).
   3. Eligible total capital = 50 + 25 = → ₹75.00 crore (CRAR = 75 ÷ 1000 × 100 = 7.50%, short of 8% by ₹5.00 crore).
* Method 2 (percentage of RWA route):
   1. Tier 1 ratio = $50 \div 1000 = 5.00%$.
   2. Max subordinated debt = half of Tier 1 = $2.50%$ of RWAs (₹25.00 crore).
   3. Total eligible CRAR = $5.00% + 2.50% = 7.50%$ (₹75.00 crore).
* Both match: ₹75.00 crore (7.50% CRAR) in both methods.