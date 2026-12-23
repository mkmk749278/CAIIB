# CAIIB ABM Past-Question Audit — Classes A06, A07, A08, A09, A10

| No. | Verdict | Your answer, worked out from the classes only (at most 20 words; a sum: show it) | Exact spoken words that gave it to you |
| :---- | :---- | :---- | :---- |
| 1 | YES | Find median, sum positive gaps | x - median |
| 2 | YES | Sort data, find median, average absolute deviations | x - median |
| 3 | YES | Find mean x_bar, sum | x - x_bar |
| 4 | YES | Arithmetic mean of absolute deviations from mean or median (not divided by average, which gives coefficient of MD). | "That brings us to mean deviation, also called average deviation, which takes the arithmetic mean of the absolute deviations of every item from an average" |
| 5 | YES | Mean deviation is always minimum when measured from the median (e.g. 4.4 from median vs 4.8 from mean). | "The median: mean deviation about the median is always the minimum." |
| 6 | YES | Quartile deviation (semi-interquartile range) = (Q3 - Q1) / 2; do not confuse with IQR = Q3 - Q1. | "Half of that distance, third quartile minus first quartile, divided by two, is called the quartile deviation, also known as the semi-interquartile range" |
| 7 | YES | Range = L - S; Coefficient of Range = (L - S)/(L + S) (e.g. 90,10 -> 80/100 = 0.80). | "To turn range into a unit-free relative measure, compute the coefficient of range: largest minus smallest, divided by largest plus smallest." |
| 8 | YES | Class teaches SD definition, non-negativity, ungrouped (N vs n-1), shortcut, grouped, origin/scale rules, and combined SD. | "So you square every gap to make every number positive, average those squared gaps to get Variance, and then take the square root" |
| 9 | YES | Population SD = sqrt(sum(x-mean)^2 / N); Sample SD = sqrt(sum(x-mean)^2 / (n-1)); plus shortcut and grouped formulas. | "Remember it like this: a population divides by N, a sample divides by n minus one." |
| 10 | YES | SD is the square root of variance, expressed in original data units; always >= 0, equals 0 for identical values. | "That square root is Standard Deviation." |
| 11 | YES | Average of squared deviations from mean: pop Var = SS/N, sample s^2 = SS/(n-1), grouped = sum(f*(m-mean)^2)/N. | "So you square every gap to make every number positive, average those squared gaps to get Variance" |
| 12 | YES | Class covers ungrouped/grouped SD and variance, shortcut formula, identical values (=0), origin/scale rules, and combined SD. | "First, ungrouped variance and standard deviation: using N for a population and n minus one for a sample" |
| 13 | YES | Drop +2; square multiplier 4: Var(4X + 2) = 4^2 * Var(X) = 16 * 3 = 48. | "If the variance of a random variable X is three, what is the variance of four X plus two?" |
| 14 | YES | CV = (SD / Mean) * 100, expressing spread as a unit-free percentage (requires strictly positive mean). | "Coefficient of Variation, or CV: divide standard deviation by arithmetic mean, and multiply by one hundred to express spread as a pure percentage" |
| 15 | YES | CV = (SD/Mean)*100; lower CV means higher consistency; requires positive mean; can back-solve Mean or SD. | "So: CV is SD over Mean times one hundred: lower CV means steadier performance." |
| 16 | YES | Mean = (SD / CV) * 100 = (8 / 10) * 100 = 80. | "Rearranging CV equals SD over Mean times one hundred gives Mean equals SD divided by CV, times one hundred." |
| 17 | YES | Variance = SD^2 (average squared deviation); CV = (SD / Mean) * 100 (lower CV = more consistent). | "Variance is already the square of standard deviation, so press fifty-four point seven six and tap the square-root key once" |
| 18 | YES | Compute CV = (SD/Mean)*100 to compare consistency, or rearrange for Mean = (SD/CV)*100 and SD = (CV*Mean)/100. | "Rearranging CV equals SD over Mean times one hundred gives SD equals CV times Mean, divided by one hundred." |
| 19 | YES | Class teaches CV formula, multi-branch consistency comparison (lower CV = steadier), back-solving Mean/SD, and zero-mean limit. | "Remember what CV measures: it measures variation, or wobble. So a lower CV means less relative wobble: higher consistency and greater steadiness." |
| 20 | NO | SD = sqrt(5/4) = 1.12 (pop) from A07; missing Standard Error formula SE = SD/sqrt(n) (taught in A14). | — |
| 21 | YES | Within-group variation is spread inside each group; between-group variation is distance between group means and combined mean. | "The spread inside each group is the within-group variation. The distance between the group averages and the combined average is the between-group variation." |
| 22 | NO | SD = sqrt(1.06) = 1.03 from A07; missing Standard Error formula SE = SD/sqrt(n) = 0.1628 (taught in A14). | — |
| 23 | YES | Compute Mean and SD from 5 weights, then CV = (SD/Mean)*100 (Q29: SD = 2.83, CV = 47.14%). | "So the whole procedure is: mean first, gaps next, square each gap, average, then square root." |
| 24 | YES | CV = (SD / Mean) * 100; lower CV signals greater consistency. | "To compare relative spread fairly, we use the Coefficient of Variation, or CV: divide standard deviation by arithmetic mean, and multiply by one hundred" |
| 25 | YES | Class covers SD definition, ungrouped (N and n-1), shortcut, grouped, properties (0, origin, scale), and combined SD. | "That measure is Variance and its square root, Standard Deviation." |
| 26 | NO | Missing term 'coefficient of SD' (= SD/Mean); A07 only teaches CV = (SD/Mean)*100 (if 55% = CV, Mean = 27.27). | — |
| 27 | YES | Find mean, gaps (x - mean), square gaps, sum, divide by N (or n-1 for sample), take square root. | "So the whole procedure is: mean first, gaps next, square each gap, average, then square root." |
| 28 | YES | Class teaches ungrouped (N, n-1), shortcut, grouped, linear-transformation, and combined SD calculations. | "First find the arithmetic mean. Next measure how far each figure sits from that mean: those gaps are called deviations." |
| 29 | YES | Mean=30/5=6; SS=16+4+0+4+16=40; pop SD=sqrt(8)=2.83; CV=(2.83/6)*100=47.14%. | "If an Indian banking exam question gives raw numbers silently without saying sample or population, check N first and keep n minus one ready" |
| 30 | YES | Var = SS/N (or SS/(n-1)); SD = sqrt(Var); CV = (SD / Mean) * 100. | "Variance is already the square of standard deviation, so press fifty-four point seven six and tap the square-root key once" |
| 31 | YES | Mean first, deviations next, square each deviation, average by N (or n-1), then take square root. | "So the whole procedure is: mean first, gaps next, square each gap, average, then square root." |
| 32 | YES | CV = (SD / Mean) * 100; lower CV = steadier; Mean = (SD/CV)*100; SD = (CV*Mean)/100. | "So: CV is SD over Mean times one hundred: lower CV means steadier performance." |
| 33 | YES | Positive skew has tail to right and bulk on left of mean; skewness is named after the tail. | "the tail stretches to the right, and the bulk of the observations sits on the left side of the mean." |
| 34 | YES | Negatively skewed (left-skewed) distribution, where Mean < Median < Mode. | "Those low outliers drag the arithmetic mean down to the left of the median, leaving the mode highest on the right" |
| 35 | YES | Mean > Median > Mode (long right tail pulls mean highest while mode stays at left peak). | "the three averages always line up in one fixed order for positive skewness: mean is greater than median, and median is greater than mode." |
| 36 | YES | Class covers skewness (types, Pearson, Bowley, beta1/gamma1) and kurtosis (beta2, gamma2, meso/lepto/platykurtic, traps). | "Today we measure both parts of distribution shape: skewness for sideways tilt, and kurtosis for peak and tail heaviness." |
| 37 | YES | Mesokurtic: beta2 = 3 (normal); Leptokurtic: beta2 > 3 (peaked, fat tails); Platykurtic: beta2 < 3 (flat, thin tails). | "Here beta-two is greater than three, and excess kurtosis is positive." |
| 38 | YES | Mean > Median > Mode (right tail pulls mean up; bulk sits on left). | "Mean is greater than median, and median is greater than mode: because the long right tail pulls the mean furthest up" |
| 39 | YES | beta2 = mu4/mu2^2 = mu4/SD^4 = E[((x-mu)/SD)^4]; excess kurtosis gamma2 = beta2 - 3. | "Mu-four divided by mu-two squared: or equivalently mu-four divided by standard deviation to the fourth power." |
| 40 | NO | Missing actual question text/numbers; recall only says 'flying bird', not covered in A09. | — |
| 41 | YES | Conditional probability P(B | A) shrinks sample space to A alone; do not flip given; Bayes updates prior to posterior. |
| 42 | NO | Missing explicit symbolic formulas P(B | A) = P(A and B)/P(A) and P(A and B) = P(A)*P(B |
| 43 | YES | Given shrinks sample space to condition A; P(B | A) != P(A |
| 44 | YES | Without replacement: (4/10) * (3/9) * (2/8) = 24/720 = 1/30 = 0.0333. | "First multiply the numerators: four times three times two equals twenty-four. Jot down twenty-four. Now multiply the denominators: ten times nine times eight" |
| 45 | YES | Classical probability: 4 aces / 52 cards = 4/52 = 1/13 = 0.0769. | "There are four aces in the deck, so the chance of drawing an ace on one pick is four divided by fifty-two" |
| 46 | YES | Total = 3 + 7 + 10 = 20; P(white) = 10/20 = 1/2 = 0.50. | "On a basic calculator, press ten, divided by, twenty, equals. You get zero point five, or one-half." |
| 47 | YES | Combinations: 4C3 / 10C3 = 4 / 120 = 1/30 = 0.0333 (same as (4/10)*(3/9)*(2/8)). | "Whenever you pick a group and order does not matter, you use combinations, written n C r." |
| 48 | YES | Class covers classical/empirical/subjective probability, addition, multiplication, complement, conditional, Bayes' tree, nCr, and nPr. | "Those four rules are the Addition Rule for either-or, the Multiplication Rule for and, the Complement Rule for at least one, and Bayes' Theorem" |
| 49 | YES | Empirical relative frequency = 6 / 30 = 0.20 (or 1/5). | "During a training drill, an auditor rolls a die thirty times and sees the number four appear six times." |
| 50 | YES | Classical two-dice outcomes (36 pairs, e.g. prime sum 15/36, double-3 1/36) and empirical die roll (6/30). | "Two fair six-sided dice are thrown together, giving thirty-six equally likely pairs." |
| 51 | YES | Taught in A09 (in this file): P(B | A) shrinks universe to A; do not flip given; Bayes' tree updates odds. |
| 52 | YES | Bar height equals probability of each value; all bar heights sum to 1; compute E(X), Var(X), SD, CDF from heights. | "the height of each bar is the probability of that value. All the heights together make one." |
| 53 | NO | A10 gives SD = sqrt(1.4875) = 1.2196; missing SE = SD/sqrt(n) = 0.1928 (A14). Recalled 1.2197/40 is wrong (forgot sqrt). | — |
| 54 | NO | Missing SE = SD/sqrt(n) (A14) and sample size n; also recalled f(x) sums to 0.90 != 1.00 (invalid distribution). | — |
| 55 | YES | E(X) = 100,000 * 0.10 + 0 * 0.90 = Rs 10,000. | "Multiply each prize by its chance: one hundred thousand times zero point one zero equals ten thousand." |
| 56 | YES | Number of coins landing heads when flipped three times (countable, so discrete, not continuous). | "The number of coins landing heads when three coins are flipped: that is countable, so it is a discrete random variable." |

## What to add

1. **A07 & A10 — Q20, Q22, Q53, Q54: Standard Error of the Mean (`SE = SD / sqrt(n)`) cross-reference.** Although Standard Error is formally taught in **A14** (*Sampling Methods and the Standard Error*), CAIIB exams repeatedly pair Standard Deviation and Standard Error in the same numerical (both raw/variance questions in A07 and discrete probability-distribution questions in A10). Add one brief bridge sentence in A07 and A10 giving the formula: \$\text{SE} = \text{SD} / \sqrt{n}\$ (warning not to divide by \$n\$ instead of \$\sqrt{n}\$). Worked formulas: Q20: \$\text{SD} = \sqrt{5/4} = 1.1180\$, \$\text{SE} = 1.1180 / \sqrt{4} = 0.5590\$; Q22: \$\text{SD} = \sqrt{1.06} = 1.0296\$, \$\text{SE} = 1.0296 / \sqrt{40} = 0.1628\$; Q53: \$\text{SD} = \sqrt{1.4875} = 1.2196\$, \$\text{SE} = 1.2196 / \sqrt{40} = 0.1928\$. Source: standard mathematical definition (worked formulas above; cross-reference to A14).
2. **A07 — Q26: Coefficient of Standard Deviation vs. Coefficient of Variation.** Add one sentence stating that the **Coefficient of Standard Deviation** is \$\text{SD} / \text{Mean}\$ (without multiplying by 100), whereas **Coefficient of Variation (CV)** expresses the same ratio as a percentage, \$(\text{SD} / \text{Mean}) \times 100\$. Worked formula for Q26: given \$\text{SD} = 15\$ and coefficient of \$\text{SD} = 55% = 0.55\$, \$\text{Mean} = 15 / 0.55 = 27.27\$. Official source: NO SOURCE (standard Indian statistics / IIBF terminology).
3. **A09 — Q42: Explicit conditional probability and general multiplication formulas.** Add two spoken sentences stating the formal identities alongside the count/tree method: \$P(B \mid A) = P(A \cap B) / P(A)\$ (for \$P(A) > 0\$) and the general multiplication rule for dependent events, \$P(A \cap B) = P(A) \times P(B \mid A)\$. Worked formula: e.g., if \$P(A) = 0.40\$ and \$P(B \mid A) = 0.05\$, then \$P(A \cap B) = 0.40 \times 0.05 = 0.02\$, and \$P(B \mid A) = 0.02 / 0.40 = 0.05\$.
4. **A09 — Q40: 'Flying bird' recall.** No addition possible from this recall alone because the actual question text, numbers, and probability concept are missing. Official source: NO SOURCE.

## Contradictions

None found across A06, A07, A08, A09, and A10. All definitions, formulas, and worked calculations across the five classes are internally consistent and mathematically accurate.
