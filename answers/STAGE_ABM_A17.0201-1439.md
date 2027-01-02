Boards JSON for ABM_A17 (Confidence Intervals and Estimation).

```json
[
  {
    "kind": "cards",
    "heading": "Homework Recap: Why a Range Matters",
    "cards": [
      {
        "big": "Point Estimate",
        "tone": "coral",
        "facts": [
          [1, "Safety lane around a point estimate"],
          [3, "n = 64 SME loans; mean = ₹ 45 lakh"],
          [3, "Population SD (σ) = ₹ 16 lakh"]
        ]
      },
      {
        "big": "Standard Error",
        "tone": "teal",
        "facts": [
          [4, "SE = 16 / √64 = 16 / 8 = ₹ 2 lakh"],
          [4, "Add ± Margin of Error for precision"]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Gomti Bank, Lucknow — Kalpana's Requests",
    "cards": [
      {
        "big": "SME Loans",
        "tone": "gold",
        "facts": [
          [6, "Regional Head Kalpana calls Alka"],
          [7, "64 SME loans, mean ₹ 45 lakh"],
          [7, "Need 95% and 99% Confidence Intervals"]
        ]
      },
      {
        "big": "KYC Audit",
        "tone": "teal",
        "facts": [
          [8, "Farooq: 40 of 200 accounts lack KYC"],
          [8, "Need 95% CI + sample size (±4% cap)"],
          [10, "Watch the rounding trap"]
        ]
      }
    ]
  },
  {
    "kind": "list",
    "heading": "Confidence Interval Skeleton & Meaning",
    "rows": [
      [11, "CI = Point Estimate ± Margin of Error"],
      [12, "Margin of Error = Critical Z × Standard Error"],
      [15, "95% confident = ~95 of 100 intervals catch mean"],
      [17, "Confidence is in the method, not a moving mean"]
    ]
  },
  {
    "kind": "question",
    "heading": "Higher Confidence: Width & Standard Error?",
    "lines": [
      [19, "Raise confidence: 90% -> 95% -> 99% (n = 64)"],
      [20, "Does CI get wider or narrower? Does SE change?"]
    ],
    "answer": [
      [21, "Interval gets WIDER (more sure, less precise)"],
      [22, "Standard Error stays UNCHANGED"],
      [23, "Higher confidence = wider; bigger n = tighter"]
    ]
  },
  {
    "kind": "question",
    "heading": "Cutting Standard Error in Half",
    "lines": [
      [25, "SE has √n in the denominator"],
      [26, "To halve Margin of Error, multiply n by 4"],
      [27, "n = 64 gives SE = 2. What n gives SE = 1?"]
    ],
    "answer": [
      [28, "n = 4 × 64 = 256 (√256 = 16; 16/16 = 1)"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Three Critical Z Values (Two-Sided)",
    "cards": [
      {
        "big": "90% -> 1.645",
        "tone": "gold",
        "facts": [
          [30, "Carry all 3 Z values in your head"],
          [31, "5% in each tail; Z = 1.645"]
        ]
      },
      {
        "big": "95% -> 1.96",
        "tone": "teal",
        "facts": [
          [32, "2.5% in each tail; Z = 1.96"],
          [36, "VaR 95% is 1-tail (1.645); CI is 1.96"]
        ]
      },
      {
        "big": "99% -> 2.58",
        "tone": "coral",
        "facts": [
          [33, "0.5% in each tail; Z = 2.58 (2.576)"],
          [37, "±1/2/3 SE: 68.3% / 95.5% / 99.7%"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Quick Recall: ±2 SE vs Exact 95% CI",
    "lines": [
      [38, "Confidence level for ±2 SE?"],
      [38, "Z value for an exact 95% two-sided CI?"]
    ],
    "answer": [
      [39, "±2 SE = 95.5% (95.44%)"],
      [39, "Exact 95% two-sided CI -> Z = 1.96"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Gomti Bank: 95% & 99% CI for SME Loans",
    "given": [41, "x̄ = ₹ 45 lakh, σ = ₹ 16 lakh, n = 64"],
    "steps": [
      [42, "SE = 16 / √64 = 16 / 8 = ₹ 2 lakh"],
      [43, "95% ME = 1.96 × 2 = ₹ 3.92 lakh"],
      [44, "95% CI: ₹ 41.08 lakh to ₹ 48.92 lakh"],
      [45, "99% CI: 45 ± 5.16 = ₹ 39.84 to 50.16 L"]
    ]
  },
  {
    "kind": "list",
    "heading": "Two Guardrails Before You Calculate",
    "rows": [
      [47, "1. Never use raw σ; divide by √n for SE first"],
      [48, "2. Finite pop. (n > 5% of N): apply FPC"],
      [49, "FPC multiplier = √[(N − n) / (N − 1)]"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Finite Population Correction",
    "lines": [
      [51, "σ = 12, sample n = 144, branch N = 400"],
      [52, "What is the corrected Standard Error?"]
    ],
    "answer": [
      [54, "Raw SE = 12 / √144 = 12 / 12 = 1"],
      [57, "FPC = √[(400 − 144) / 399] = √(256 / 399)"],
      [59, "√0.6416 = 0.80"],
      [60, "Corrected SE = 1 × 0.80 = 0.80"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Guardrail 3: Z vs t-Distribution",
    "cards": [
      {
        "big": "Use Z",
        "tone": "teal",
        "facts": [
          [61, "Large sample: n ≥ 30 (even with s)"],
          [61, "Small n < 30 ONLY if σ is known"]
        ]
      },
      {
        "big": "Use t (df=n−1)",
        "tone": "coral",
        "facts": [
          [62, "Small sample: n < 30 AND σ unknown"],
          [62, "Degrees of freedom = n − 1"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: 100 Gold Loans (95% CI)",
    "lines": [
      [64, "n = 100, x̄ = ₹ 60,000, known σ = ₹ 15,000"],
      [64, "Find SE, 95% Margin of Error, and 95% CI"]
    ],
    "answer": [
      [66, "SE = 15,000 / √100 = ₹ 1,500"],
      [67, "ME = 1.96 × 1,500 = ₹ 2,940"],
      [67, "95% CI: ₹ 57,060 to ₹ 62,940"]
    ]
  },
  {
    "kind": "question",
    "heading": "Follow-Up: Only 25 Loans & Sample SD",
    "lines": [
      [68, "n = 25 gold loans, only sample s = ₹ 15,000"],
      [68, "Can Dheeraj still use Z = 1.96?"]
    ],
    "answer": [
      [69, "No — n < 30 and σ unknown"],
      [69, "Use t-distribution with df = 24"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: 95% CI Using t-Distribution",
    "lines": [
      [71, "n = 25, x̄ = ₹ 40,000, s = ₹ 10,000"],
      [72, "Given t (df = 24) = 2.064"],
      [73, "What is the 95% Confidence Interval?"]
    ],
    "answer": [
      [74, "SE = 10 / √25 = 10 / 5 = ₹ 2,000"],
      [75, "ME = 2 × 2.064 = ₹ 4,128"],
      [76, "95% CI: ₹ 35,872 to ₹ 44,128"],
      [77, "Using 1.96 would be narrower and wrong"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Proportion CI: Farooq's KYC Audit",
    "given": [79, "40 of 200 lack KYC -> p = 0.20, q = 0.80"],
    "steps": [
      [81, "p×q / n = 0.20 × 0.80 / 200 = 0.0008"],
      [82, "SE = √0.0008 = 0.02828 (2.83%)"],
      [83, "95% ME = 1.96 × 0.02828 = 5.54%"],
      [84, "95% CI: 14.46% to 25.54%"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: 400 Debit Cards (95% CI)",
    "lines": [
      [86, "n = 400 debit cards; 256 active digitally"],
      [86, "Find p, SE of proportion, and 95% CI"]
    ],
    "answer": [
      [87, "p = 256 / 400 = 0.64; q = 0.36"],
      [88, "SE = √(0.64 × 0.36 / 400) = 0.024 (2.4%)"],
      [89, "ME = 1.96 × 0.024 = 4.70%"],
      [89, "95% CI: 59.30% to 68.70%"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Past-Exam Twist: SE of Proportion vs Count",
    "given": [90, "n = 40 files, 15% defective (p = 0.15)"],
    "steps": [
      [91, "SE(p) = √(0.15 × 0.85 / 40) = 0.0565"],
      [91, "SE(count) = 40 × 0.0565 = 2.26 files"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Required Sample Size: Mean Formula",
    "given": [93, "95% CI, σ = ₹ 16 lakh, target ME ≤ ₹ 2.50 lakh"],
    "steps": [
      [94, "n = (Z × σ / ME)²"],
      [95, "(1.96 × 16 / 2.50)² = 12.544² = 157.35"],
      [97, "Always round UP -> 158 loans"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Required Sample Size: Proportion Formula",
    "given": [98, "95% CI, ME ≤ 4% (0.04), no prior p -> 0.50"],
    "steps": [
      [99, "Worst-case: p × q = 0.5 × 0.5 = 0.25"],
      [100, "(1.96 × 0.5 / 0.04)² = 24.5² = 600.25"],
      [100, "Round UP -> 601 accounts"],
      [102, "With p=0.20, ME=5%: 245.9 -> 246"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Teller Wait Time Sample Size",
    "lines": [
      [104, "Note for proportions: n×p ≥ 5 and n×q ≥ 5"],
      [107, "σ = 6 min, 95% CI, target ME ≤ 1.5 min"],
      [107, "How many customers must Alka time?"]
    ],
    "answer": [
      [108, "1.96 × 6 / 1.5 = 7.84"],
      [108, "7.84² = 61.47 -> round UP: 62 customers"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Reading a Confidence Interval Backwards",
    "given": [112, "95% CI: ₹ 28 lakh to ₹ 36 lakh"],
    "steps": [
      [110, "Point estimate = (Lower + Upper) / 2"],
      [111, "Margin of Error = (Upper − Lower) / 2"],
      [112, "Mean = (28 + 36) / 2 = ₹ 32 lakh"],
      [113, "ME = (36 − 28) / 2 = ₹ 4 lakh"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Backwards Check (Digital Share)",
    "lines": [
      [114, "95% CI for digital share: 54% to 66%"],
      [114, "Find sample proportion and Margin of Error"]
    ],
    "answer": [
      [115, "p = (54 + 66) / 2 = 60%"],
      [115, "ME = (66 − 54) / 2 = 6%"]
    ]
  },
  {
    "kind": "question",
    "heading": "Type I vs Type II Error",
    "lines": [
      [117, "Type I (α): reject a true null (false alarm)"],
      [118, "Type II (β): fail to reject a false null"],
      [121, "Branch is clean; audit calls it dirty"],
      [122, "Type I error or Type II error?"]
    ],
    "answer": [
      [123, "Type I error (rejecting what is true)"]
    ]
  },
  {
    "kind": "question",
    "heading": "Two Means vs Three or More Means",
    "lines": [
      [125, "2 groups -> t-test or Z-test"],
      [127, "3+ groups -> ANOVA (F = between / within)"],
      [129, "Compare average wait time across 5 branches"],
      [130, "t-test or ANOVA?"]
    ],
    "answer": [
      [131, "ANOVA (more than two averages)"]
    ]
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q1: Standard Error",
    "lines": [
      [133, "Rajahmundry: Bhaskar, Anuradha & Madhukar"],
      [134, "n = 64 accounts, x̄ = ₹ 50 lakh, σ = ₹ 12 lakh"],
      [136, "Q1: Compute Standard Error of the mean"]
    ],
    "answer": [
      [137, "SE = 12 / √64 = 12 / 8 = ₹ 1.50 lakh"]
    ]
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q2: 95% CI",
    "lines": [
      [138, "x̄ = ₹ 50 lakh, SE = ₹ 1.50 lakh (Z not given)"],
      [138, "Q2: Calculate the 95% Confidence Interval"]
    ],
    "answer": [
      [139, "Z = 1.96; ME = 1.96 × 1.50 = ₹ 2.94 lakh"],
      [139, "95% CI: ₹ 47.06 lakh to ₹ 52.94 lakh"]
    ]
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q3: Raise to 99%",
    "lines": [
      [140, "Raise confidence from 95% to 99% (n = 64)"],
      [140, "Q3: Effect on SE & width? New ME and 99% CI?"]
    ],
    "answer": [
      [141, "SE stays ₹ 1.50 lakh; interval gets WIDER"],
      [141, "ME = 2.58 × 1.50 = ₹ 3.87 lakh"],
      [141, "99% CI: ₹ 46.13 lakh to ₹ 53.87 lakh"]
    ]
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q4: Mobile Banking CI",
    "lines": [
      [142, "Madhukar: 260 of 400 customers active"],
      [142, "Q4: Compute SE(p) and 95% CI"]
    ],
    "answer": [
      [143, "p = 260 / 400 = 0.65; q = 0.35"],
      [145, "SE = √(0.65 × 0.35 / 400) = 0.02385"],
      [146, "ME = 1.96 × 0.02385 = 4.67%"],
      [146, "95% CI: 60.33% to 69.67%"]
    ]
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q5: Sample Size",
    "lines": [
      [147, "95% CI, ME ≤ 2% (0.02), worst-case p = 0.50"],
      [147, "Q5: How many customers must Madhukar survey?"]
    ],
    "answer": [
      [148, "1.96 × 0.5 / 0.02 = 49"],
      [148, "49 × 49 = 2,401 customers (exact)"]
    ]
  },
  {
    "kind": "map",
    "heading": "ABM A17 — Three-Point Closing Recall",
    "center": "Conf. Int.",
    "branches": [
      {
        "label": "Z & Width",
        "ask": [151, "3 Z values & effect of higher conf.?"],
        "tell": [152, "1.645, 1.96, 2.58; wider, SE same"]
      },
      {
        "label": "t & Round Up",
        "ask": [153, "n<30 σ unknown? Round 600.25?"],
        "tell": [154, "t (df=n−1); always round UP -> 601"]
      },
      {
        "label": "Backwards & Err",
        "ask": [155, "Recover x̄, ME? Reject true H₀?"],
        "tell": [156, "Half sum & gap; Type I error"]
      }
    ]
  },
  {
    "kind": "end",
    "heading": "Two Slips & Tonight's Homework",
    "title": "Two Slips & Tonight's Homework",
    "lines": [
      [158, "Trap 1: never use 1.645 for 95% two-sided CI"],
      [159, "Trap 2: always round sample size UP"],
      [160, "Homework: 95% CI ₹ 38L to ₹ 46L -> x̄ & ME?"],
      [162, "Next time: two columns side by side"]
    ]
  }
]
```
