# Blind Listening Review — ABM Lesson A18 (`r8`)

## Part 1: The Student

### 1. What I remember after listening once (and what is fuzzy)
- **What stuck clearly:**
  - **Scatter diagram first:** Plot X (horizontal) against Y (vertical) before touching a calculator. Check four things: **direction** (positive/negative; a flat horizontal line shows no relationship), **strength**, **shape** (a tight **U-shaped curve** has a real relationship yet scores near zero on straight-line \$r\$), and **outliers**.
  - **Pearson correlation (\$r\$):** Always stays inside **\$-1\$ to \$+1\$** (anything like \$+1.12\$ or \$+1.20\$ is mathematically impossible), has no units (shifting or rescaling leaves \$r\$ unchanged), is symmetric (\$r(X,Y) = r(Y,X)\$), and **never proves causation**.
  - **Three ways to compute \$r\$:** (1) Deviation method (\$\frac{\sum dx\,dy}{\sqrt{\sum dx^2 \cdot \sum dy^2}}\$), (2) Covariance shortcut (\$r = \frac{\text{Cov}(X,Y)}{\text{SD}_X \cdot \text{SD}_Y}\$, plus working backwards \$\text{Cov} = r \cdot \text{SD}_X \cdot \text{SD}_Y\$ and computing covariance via \$\frac{\sum dx\,dy}{n}\$ or \$n - 1\$ for a sample), and (3) Raw column totals formula.
  - **Spearman rank correlation (\$\rho\$):** For ranked data or steady one-way curves: \$\rho = 1 - \frac{6\sum d^2}{n(n^2 - 1)}\$ (with \$\sum d = 0\$ as a sanity check). For ties, share the average rank and add \$\frac{m^3 - m}{12}\$ to \$\sum d^2\$ for every tied group (`0.5` for a pair, `2` for a triple).
  - **Coefficient of determination (\$r^2\$):** Never read \$r\$ itself as percentage explained — square it. \$r^2\$ is always between `0` and `1` (never negative), and \$1 - r^2\$ stays unexplained (e.g., \$r = -0.90 \Rightarrow 81\%\$ explained, \$19\%\$ unexplained).
  - **Standard Error of \$r\$ vs. Probable Error (PE):**
    - \$\text{SE}(r) = \sqrt{\frac{1 - r^2}{n - 2}}\$, used for the \$t\$-test (\$t = r / \text{SE}\$, compared against `1.96` for large samples or the \$t\$-table at \$n - 2\$ degrees of freedom for smaller samples) and rough 95% confidence interval (\$r \pm 1.96\,\text{SE}\$).
    - \$\text{PE} = 0.6745 \times \frac{1 - r^2}{\sqrt{n}}\$; significant if \$|r| > 6 \times \text{PE}\$, no real evidence if \$|r| < \text{PE}\$.
- **What is fuzzy:**
  - Nothing major. Every formula, calculator step, and exam trap (U-curve, \$|r| \le 1\$, \$r\$ vs. \$r^2\$, \$\text{SE}\$ on \$n - 2\$ inside the root vs. \$\text{PE}\$ on \$\sqrt{n}\$ with `0.6745`) stuck cleanly on the first listen.

### 2. Flow and topic transitions
- Feels like one tightly connected class from start to finish: confidence-interval homework → Lucknow's marketing-spend vs. deposits sheet → scatter diagram → Pearson \$r\$ (deviations, covariance, raw totals) → Spearman \$\rho\$ (including ties) → \$r^2\$ → \$\text{SE}(r)\$, \$t\$-test, and \$\text{PE}\$ → Amravati 5-question audit → closing recall and regression teaser. No jarring jumps.

### 3. Places where I got lost or confused
- None that made me stop or rewind. All three practice exercises (training hours vs. complaints, 5 loan officers' tied ranks, and Amravati Q3's six gold-loan totals) now read every input number clearly aloud before the pause, so every single sum is completely doable by ear on a phone.

### 4. Clumsy, robotic, choppy, or repetitive lines
- None. The spoken Indian English is calm, crisp, and easy to listen to after office hours.

### 5. Questions and pauses
- Very effective throughout — every multi-step calculator sum (`15–25s`) explicitly tells me to pause the video if I need extra time, while quick conceptual checks (`5–12s`) keep momentum high.
- Worth keeping: all of them.

### 6. Suggestions for places in 2 to 4
- No rewrites needed; no line broke clarity or flow enough to warrant changing.

### 7. Scores out of 10 & Verdict
- **Clarity:** 9/10
- **Flow between topics:** 9/10
- **Exam preparation:** 9/10
- **Likelihood to keep watching:** 9/10
- **Would I pay for a course of lessons like this?** Yes. Scatter-plot curvature traps, Pearson \$r\$ via deviations/covariance/raw totals, Spearman \$\rho\$ with tie corrections, \$r^2\$, \$\text{SE}(r)\$/\$t\$-test, and \$\text{PE}\$ (\$6 \times \text{PE}\$ rule) are high-frequency CAIIB ABM numericals, and every calculation is fully self-contained by ear for a basic exam calculator.

---

## Part 2: The Fixes

No edits needed — no faults found that would make a first-time listener stop, rewind, or misapply a formula.

---

## Part 3: The Pauses

No pause faults found — none of the answers are given away prematurely, and every pause (paired with pause-the-video prompts on multi-step sums) gives enough time for the work asked.
