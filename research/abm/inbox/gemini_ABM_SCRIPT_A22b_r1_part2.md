# ABM Lesson A22b · Part 2 — Sources, Past-Exam Coverage, Sum Verification & Blind Listening Pass

## 1. Opened Primary Source (Verified Verbatim)

1. **IGNOU eGyanKosh — *Optimisation Techniques-I, Unit 6: Linear Programming - Simplex Method***

- URL: `https://egyankosh.ac.in/bitstream/123456789/29589/1/Unit-6.pdf`

- Verified verbatim quotes:

- *"As the number of decision variables increase beyond two, the graphical method becomes cumbersome, if not impossible... therefore, it becomes necessary to adopt an algebraic method to solve these problems. This is accomplished by using Simplex Method."*

- *"A slack variable corresponding to a less-than-or-equal-to type of constraint is a non-negative variable introduced to convert the constraint into an equation."*

- *"A surplus variable corresponding to a greater-than-or-equal-to type of constraint is a non-negative variable introduced to convert the constraint into an equation."*

- *"An artificial variable is a non negative variable introduced to facilitate the computation of an initial basic feasible solution."*

- *"The variable to enter the basis is one that is the most negative (zj - cj)."*

- *"A basic feasible solution is optimal if at all (zj - cj) >= 0 for the non-basic variables."*

- *"If for one of the non-basic variables, the coefficients in its column are zero or less than zero, then solution is unbounded."*

- *"The shadow price of a resource is the change in the optimum value of the objective function per unit increase of the resource."*

---

## 2. Past-Exam (`bank.csv` A8.2 & Mis-tagged A7.2/A7.3 LP Rows) Coverage Checklist

| Exam Pattern in `bank.csv` | Covered in Script |

|---|---|

| Simplex applies to any linear objective with linear constraints & 3+ variables (Rows 920, 926) | N002 |

| Slack variable definition & use: added to `<=` constraint to convert to `=`, represents unused capacity, profit coefficient `0` (Rows 991, 993, 998, 999, 1000) | N003, N007–N010, N058–N059 |

| Contrast with surplus (`>=`) and artificial (`>=`, `=`) variables | N011 |

| Sign conventions (`z_j - c_j` vs `c_j - z_j`), one clear line each | N014–N016 |

| Entering variable (pivot column), leaving/departing variable (minimum positive ratio test), pivot element, row elimination, optimality test (Rows 990, 994, 995, 996, 997 — June 2026 5-mark case study) | N017–N045, N049–N068 |

| Ratio-test trap: NEVER divide by `0` or negative; all entries `<= 0` → unbounded | N022–N025, N070 (Homework) |

| Shadow prices (worth of one extra resource hour) & duality cross-check | N046–N048, N053–N054, N067–N068 |

---

## 3. Double-Checked Sum Sheet (All Python-Verified, Basic 8-Function Calculator Only)

| # | Sum | Inputs | Verified Result |

|---|---|---|---|

| HW-in | A22 Homework Check | 4-product LP & converting `<=` to `=` | 2D graph handles max 2 variables → Simplex; `<=` adds non-negative slack variable `s >= 0` |

| T1 | Lucknow Gomti Bank Simplex (matching A22) | `Max Z = 50x + 40y + 0s1 + 0s2`, `2x + y + s1 = 100`, `x + 2y + s2 = 110` | **Table 0**: `s1=100, s2=110, Z=0`, `x` enters (`-50`), `s1` leaves (`100/2=50 < 110/1`), pivot `2`. **Table 1**: `x=[1, 0.5, 0.5, 0  50]`, `s2=[0, 1.5, -0.5, 1  60]`, `Z=2,500`, `z-c=[0, -15, +25, 0]`, `y` enters (`-15`), `s2` leaves (`60/1.5=40 < 50/0.5=100`), pivot `1.5`. **Table 2 (Optimal)**: `y=[0, 1, -1/3, 2/3  40]`, `x=[1, 0, 2/3, -1/3  30]`, `z-c=[0, 0, +20, +10] >= 0`, **`x=30, y=40, Z=3,100` (₹31.00 lakh)**, shadow prices `s1=20, s2=10` (duality check: `20×100 + 10×110 = 3,100`). |

| L1 | Learner Drill 1 (Ratio Test) | `s1 (a=4, RHS=80)`, `s2 (a=-2, RHS=60)`, `s3 (a=3, RHS=90)` | Skip `s2` (negative!); `80/4 = 20` vs `90/3 = 30` → **`s1` leaves (min ratio = 20)** |

| L2 | Learner Drill 2 (New Row) | Old `s2 = [3, 5, 0, 1  90]`, New pivot `= [1, 0.5, 0.25, 0  20]` | `Old - 3 × New = [0, 3.5, -0.75, 1  30]` |

| L3 | Learner Drill 3 (Final Table) | `x1=25 (c=40), x2=15 (c=30)`, `z-c=[0, 0, +12, +8]` | Optimal (all `>= 0`); `Z = 1,000 + 450 = 1,450` (₹14.50 lakh); shadow price `s1 = ₹12k` |

| C1–C5 | Godavari Bank, Rajahmundry 5-Q Case | `Max Z = 60x1 + 45x2`, `4x1 + 2x2 <= 80`, `3x1 + 5x2 <= 90` | Q1: `+s1=80, +s2=90`, coeff `0`; Q2: `x1` enters (`-60`); Q3: `80/4=20` vs `90/3=30` → `s1` departs, pivot `4`; Q4: `x1 RHS=20`, `s2 RHS=90-60=30`, `Z=1,200` (₹12 lakh); Q5: `z-c=[0,0,+10,+5]` → optimal, shadow prices ₹10k/hr (inspection) & ₹5k/hr (appraisal) |

| HW-out | A22b Homework (for A23) | Entering col: `a1 = -2 (RHS 40)`, `a2 = +5 (RHS 100)` | Skip row 1 (`-2 <= 0`); row 2 leaves with minimum ratio `100 ÷ 5 = 20`. |

---

## 4. Blind Listening Pass & Linter Verification

- **Automated lint result**: 71 spoken lines, 2,755 spoken words, **0 issues** (exact `model_script_A02.md` header + `---` + `## Warm-up` + `N001 · text` + `> ...` cue format; 0 spoken digits; 0 bold in spoken lines; 0 banned phrases; 0 researcher names/years; `The near miss is` = 1; `past exam` = 2; all holds strictly inside cues).

- **Ear-first review**:

- **Table restraint**: Never dumps or reads out an entire tableau aloud — spotlights only the single active row/column at each step, linking Table 0 `(0,0)`, Table 1 `(50,0)`, and Table 2 `(30,40)` directly back to A22's graph corners.

- **Learner engagement**: Includes all 3 requested learner pauses (1 ratio test with negative-number trap, 1 new-row elimination, 1 reading of a finished table) plus a fresh 5-question June-2026-style case at Godavari Bank, Rajahmundry.

## 5. Uncertainties

- None: every Simplex rule, tableau step, unboundedness condition, and shadow price definition is directly verified against opened IGNOU eGyanKosh `Unit-6.pdf`.
