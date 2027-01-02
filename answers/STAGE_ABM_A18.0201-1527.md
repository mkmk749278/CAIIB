Boards JSON for ABM_A18 (Correlation Analysis).

```json
[
  {
    "kind": "question",
    "heading": "Homework Check: Backwards CI",
    "lines": [
      [1, "Two columns side by side at Alka's desk"],
      [3, "95% CI for branch deposit: ₹ 38 lakh to ₹ 46 lakh"],
      [4, "What were the sample mean and Margin of Error?"]
    ],
    "answer": [
      [6, "Mean = (38 + 46) / 2 = ₹ 42 lakh"],
      [7, "Margin of Error = (46 − 38) / 2 = ₹ 4 lakh"],
      [8, "42 ± 4 gives 38 to 46 lakh"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Gomti Bank, Lucknow — Two Columns",
    "cards": [
      {
        "big": "Column X",
        "tone": "gold",
        "facts": [
          [10, "Kalpana sends 5 months of data"],
          [11, "Monthly local marketing spend (₹ lakh)"]
        ]
      },
      {
        "big": "Column Y",
        "tone": "teal",
        "facts": [
          [12, "New retail deposits (₹ crore)"],
          [13, "Do higher spend & deposits move together?"],
          [16, "Measure via dots, r, ranks, and r²"]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Scatter Diagram: Four Things at a Glance",
    "cards": [
      {
        "big": "1. Direction",
        "tone": "teal",
        "facts": [
          [19, "Always plot the dots first (X vs Y)"],
          [22, "Each month = 1 dot (scatter diagram)"],
          [25, "Four clues before any arithmetic"]
        ],
        "foot": [27, "Bottom-left to top-right = Positive"]
      },
      {
        "big": "2. Strength",
        "tone": "gold",
        "facts": [
          [28, "Top-left to bottom-right = Negative"],
          [30, "Tight narrow band = Strong linear"],
          [32, "Flat horizontal line = No link"]
        ]
      },
      {
        "big": "3–4. Curve/Out",
        "tone": "coral",
        "facts": [
          [35, "Tight U-curve -> r near 0 (trap!)"],
          [38, "Outlier dot drags r up or down"],
          [40, "Plot dots before pressing a key"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Quick Check: Open Counters vs Wait Time",
    "lines": [
      [42, "Y = customer wait time; X = open teller counters"],
      [42, "Dots fall in a tight band, top-left to bottom-right"],
      [43, "What direction and strength does this show?"]
    ],
    "answer": [
      [44, "Strong negative linear link"],
      [45, "More counters -> wait time drops steadily"]
    ]
  },
  {
    "kind": "list",
    "heading": "Four Rules of Pearson Correlation (r)",
    "rows": [
      [48, "Pearson r: product-moment correlation"],
      [50, "1. Always −1 ≤ r ≤ +1 (+1.2 is impossible)"],
      [53, "+1 rising, −1 falling, 0 no linear link"],
      [56, "2. Unit-free; 3. Symmetric r(X,Y) = r(Y,X)"]
    ]
  },
  {
    "kind": "list",
    "heading": "Rule 4 & Notebook Reminder",
    "rows": [
      [58, "Correlation NEVER proves causation"],
      [59, "Third factor (festive season) can push both"],
      [60, "Keep: −1 ≤ r ≤ +1, and correlation ≠ cause"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Lucknow 5 Months — Means & Deviations",
    "given": [62, "X: 2..10 (ΣX=30); Y: 10..28 (ΣY=90), n=5"],
    "steps": [
      [64, "x̄ = 30 / 5 = 6; ȳ = 90 / 5 = 18"],
      [67, "dx = X − 6 (−4 to +4); dy = Y − 18"],
      [70, "Σdx² = 40; Σdy² = 198"],
      [72, "Σ(dx × dy) = 88"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Lucknow 5 Months — Computing Pearson r",
    "given": [73, "Σdx² = 40, Σdy² = 198, Σdx·dy = 88"],
    "steps": [
      [74, "40 × 198 = 7,920"],
      [76, "√7,920 = 88.9944"],
      [77, "r = 88 / 88.9944 = +0.9888"],
      [79, "Very strong positive linear correlation"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Training Hours vs Complaints",
    "lines": [
      [82, "X (training hrs): 1, 2, 3, 4, 5"],
      [83, "Y (complaints): 10, 9, 6, 4, 1"],
      [85, "Compute Pearson r using the deviation method"]
    ],
    "answer": [
      [88, "x̄ = 15/5 = 3; ȳ = 30/5 = 6"],
      [90, "dx: −2..+2; dy: +4..−5 (opposite -> −r)"],
      [93, "Σdx² = 10; Σdy² = 54; Σdx·dy = −23"],
      [96, "√(10 × 54) = √540 = 23.2379"],
      [98, "r = −23 / 23.2379 = −0.9898 (strong −)"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Shortcut 1: From Covariance & Two SDs",
    "given": [104, "Cov(X,Y) = 18, σx = 5, σy = 4.5"],
    "steps": [
      [101, "Shortcut 1: r = Cov(X,Y) / (σx × σy)"],
      [106, "5 × 4.5 = 22.5"],
      [107, "r = 18 / 22.5 = +0.80"],
      [110, "Check: |Cov| > σx·σy is impossible"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Pearson r from Covariance",
    "lines": [
      [112, "Cov(X,Y) = −12.6, σx = 3.5, σy = 6"],
      [113, "Compute Pearson r"]
    ],
    "answer": [
      [114, "3.5 × 6 = 21"],
      [115, "r = −12.6 / 21 = −0.60 (mod-strong −)"]
    ]
  },
  {
    "kind": "question",
    "heading": "Finding Covariance (Forward & Backwards)",
    "lines": [
      [118, "Lucknow: Σdx·dy = 88 -> Cov = 88/5 = 17.6"],
      [121, "Sample Cov divides by (n − 1) = 4 -> 22"],
      [124, "Backwards: r = 0.6, σx = 5, σy = 4"],
      [126, "What is the covariance?"]
    ],
    "answer": [
      [127, "Cov = 0.6 × 5 × 4 = 12"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Shortcut 2: From Six Raw Column Totals",
    "given": [130, "n=5, ΣX=20, ΣY=30, ΣX²=90, ΣY²=200, ΣXY=134"],
    "steps": [
      [133, "Top: 5(134) − 20(30) = 670 − 600 = 70"],
      [135, "Part 1: 5(90) − 20² = 450 − 400 = 50"],
      [136, "Part 2: 5(200) − 30² = 1000 − 900 = 100"],
      [139, "r = 70 / √5000 = 70 / 70.7107 = +0.9899"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Spearman Rank Correlation (ρ) — No Ties",
    "given": [142, "Spearman ρ (ranks): d = Rx − Ry (Σd=0)"],
    "steps": [
      [145, "5 sub-branches: Σd² = 4 (Σd = 0)"],
      [148, "6 × Σd² = 6 × 4 = 24"],
      [150, "n(n² − 1) = 5 × 24 = 120"],
      [152, "ρ = 1 − (24 / 120) = 1 − 0.20 = +0.80"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Spearman ρ: Tie-Adjustment Rules",
    "cards": [
      {
        "big": "Average Rank",
        "tone": "gold",
        "facts": [
          [155, "Tied 2nd & 3rd -> both get 2.5"],
          [155, "Next item jumps to rank 4"]
        ]
      },
      {
        "big": "(m³ − m) / 12",
        "tone": "teal",
        "facts": [
          [156, "Add (m³ − m) / 12 to Σd² per tie"],
          [158, "m = 2 -> (8 − 2)/12 = +0.5"],
          [159, "m = 3 -> (27 − 3)/12 = +2.0"]
        ]
      }
    ]
  },
  {
    "kind": "sum",
    "heading": "Spearman ρ Worked Example — One Tie",
    "given": [162, "n = 5; 1 tied pair (m = 2 -> adj = +0.5)"],
    "steps": [
      [164, "Σd² = 2.5"],
      [166, "Adjusted Σd² = 2.5 + 0.5 = 3.0"],
      [168, "6(3) / 120 = 18 / 120 = 0.15"],
      [169, "ρ = 1 − 0.15 = +0.85"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Spearman ρ with One Tie",
    "lines": [
      [171, "5 loan officers; 1 tied pair in X (m = 2)"],
      [172, "X ranks: 1, 2.5, 2.5, 4, 5"],
      [174, "Y ranks: 1, 4, 2, 5, 3"],
      [176, "Compute Spearman ρ with the tie adjustment"]
    ],
    "answer": [
      [179, "d: 0, −1.5, +0.5, −1, +2"],
      [180, "Σd² = 7.5"],
      [181, "Add 0.5 (m=2) -> 8.0; 6 × 8 = 48"],
      [184, "ρ = 1 − (48 / 120) = 1 − 0.40 = +0.60"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Coefficient of Determination (r²)",
    "cards": [
      {
        "big": "Never Read r %",
        "tone": "coral",
        "facts": [
          [187, "Never read r = 0.80 as 80% explained"],
          [189, "Square r -> r² = share explained"],
          [191, "0.80² = 0.64 -> 64% explained, 36% not"]
        ]
      },
      {
        "big": "Always 0 to 1",
        "tone": "teal",
        "facts": [
          [192, "(−0.80)² is still +0.64 (never negative)"],
          [194, "Lucknow: 0.9888² = 97.78% explained"]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Standard Error of r vs Probable Error",
    "cards": [
      {
        "big": "SE(r)",
        "tone": "teal",
        "facts": [
          [197, "SE(r) = √[(1 − r²) / (n − 2)]"],
          [199, "df = n − 2 (for t-test: t = r / SE)"],
          [202, "Whole fraction sits inside √"]
        ]
      },
      {
        "big": "Probable Error",
        "tone": "gold",
        "facts": [
          [201, "PE = 0.6745 × (1 − r²) / √n"],
          [202, "Only n sits inside √"],
          [203, "|r| > 6 × PE -> significant"]
        ]
      }
    ]
  },
  {
    "kind": "sum",
    "heading": "Side-by-Side: n = 52, r = 0.80 (SE & t)",
    "given": [204, "n = 52 branches, r = 0.80 -> 1 − r² = 0.36"],
    "steps": [
      [206, "n − 2 = 50; 0.36 / 50 = 0.0072"],
      [208, "SE(r) = √0.0072 = 0.0849"],
      [211, "t = 0.80 / 0.0849 = 9.42"],
      [213, "9.42 >> 1.96 -> correlation is real"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Side-by-Side: n = 52, r = 0.80 (PE)",
    "given": [214, "n = 52 (√52 = 7.2111), 1 − r² = 0.36"],
    "steps": [
      [215, "0.6745 × 0.36 = 0.2428"],
      [216, "PE = 0.2428 / 7.2111 = 0.0337"],
      [217, "6 × PE = 0.2020"],
      [218, "0.80 >> 0.2020 -> highly significant"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: r² and SE(r)",
    "lines": [
      [221, "n = 38 branches, Pearson r = −0.60"],
      [222, "Find r² and Standard Error SE(r)"]
    ],
    "answer": [
      [223, "r² = (−0.60)² = +0.36 (36% explained)"],
      [224, "1 − r² = 0.64; n − 2 = 36"],
      [226, "SE(r) = √(0.64 / 36) = √0.0178 = 0.1333"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Testing Significance (t-Value)",
    "lines": [
      [227, "t = r / SE(r) tests if correlation is real"],
      [229, "n = 18 branches, r = 0.60"],
      [230, "What is t?"]
    ],
    "answer": [
      [231, "1 − r² = 0.64; n − 2 = 16"],
      [232, "SE = √(0.64 / 16) = √0.04 = 0.20"],
      [233, "t = 0.60 / 0.20 = 3.0"],
      [235, "3.0 > 2.12 (df=16) -> real, not chance"],
      [236, "Rough 95% CI for r: r ± 1.96 × SE(r)"]
    ]
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q1: U-Shaped Dots",
    "lines": [
      [239, "Amravati: Rohini, Uday & Kiran (5 files)"],
      [242, "40 days: footfall vs errors = tight U-curve; r = +0.02"],
      [244, "Uday says: no relationship at all"],
      [245, "Is Uday right or wrong, and why?"]
    ],
    "answer": [
      [246, "Uday is wrong"],
      [247, "Strong curved link; r checks straight lines"],
      [249, "Left & right halves cancel -> plot dots first"]
    ]
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q2: r = +1.12?",
    "lines": [
      [251, "Kiran's sheet: Cov = 28, σx = 5, σy = 5"],
      [252, "He writes r = 28 / 25 = +1.12"],
      [253, "What should Rohini tell him?"]
    ],
    "answer": [
      [254, "Reject immediately — mathematically impossible"],
      [255, "r must stay within −1 to +1; check inputs"]
    ]
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q3: Raw Totals",
    "lines": [
      [258, "n = 5, ΣX = 15, ΣY = 50, ΣXY = 134"],
      [258, "ΣX² = 55, ΣY² = 540"],
      [259, "Compute Pearson r from these six totals"]
    ],
    "answer": [
      [261, "Top: 5(134) − 15(50) = 670 − 750 = −80"],
      [263, "Part 1: 5(55) − 225 = 50"],
      [264, "Part 2: 5(540) − 2500 = 200"],
      [267, "r = −80 / √10,000 = −80 / 100 = −0.80"]
    ]
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q4: Two Bad Claims",
    "lines": [
      [270, "Borrower visits vs overdue NPA %: r = −0.90"],
      [271, "Kiran: 90% explained & visits cause drop"],
      [272, "What is wrong, and true explained %?"]
    ],
    "answer": [
      [273, "Both claims are wrong"],
      [274, "r² = (−0.90)² = 0.81 -> 81% explained"],
      [275, "Correlation ≠ causation (3rd factor possible)"]
    ]
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q5: Probable Error",
    "lines": [
      [278, "n = 25 branches, Pearson r = +0.60"],
      [279, "Compute PE and check the 6 × PE rule"]
    ],
    "answer": [
      [280, "1 − r² = 1 − 0.36 = 0.64; √25 = 5"],
      [283, "PE = (0.6745 × 0.64) / 5 = 0.0863"],
      [284, "6 × PE = 0.5180"],
      [285, "0.60 > 0.5180 -> Yes, significant"]
    ]
  },
  {
    "kind": "map",
    "heading": "ABM A18 — Four Tools for Two Columns",
    "center": "Correlation",
    "branches": [
      {
        "label": "1. Scatter Plot",
        "ask": [288, "First check on two columns?"],
        "tell": [290, "Direction, strength, curves, outliers"]
      },
      {
        "label": "2. Pearson r",
        "tell": [291, "Deviations, totals, or Cov/(σx·σy); −1..+1"]
      },
      {
        "label": "3. Spearman ρ",
        "tell": [292, "Ranks + (m³−m)/12 per tied group"]
      },
      {
        "label": "4. r², SE & PE",
        "tell": [293, "r² = % explained; SE on n−2; PE 0.6745/√n"]
      }
    ]
  },
  {
    "kind": "end",
    "heading": "Homework & Next Class",
    "title": "Homework & Next Class",
    "lines": [
      [295, "Homework: Pearson r = −0.70"],
      [296, "Find r² and % of Y variation unexplained"],
      [298, "Square r before you speak in per cent"],
      [299, "Next time: draw the forecast line through dots"]
    ]
  }
]
```
