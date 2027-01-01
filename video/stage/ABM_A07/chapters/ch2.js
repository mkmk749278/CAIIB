window.ABM_A07_CHAPTERS = window.ABM_A07_CHAPTERS || {};
window.ABM_A07_CHAPTERS[2] = [
  {
    "t0": 562.5,
    "kind": "list",
    "heading": "Grouped Frequency Table · Method",
    "items": [
      {
        "t": 562.5,
        "text": "Frequency table: midpoints (m) & counts (f)",
        "tone": "gold"
      },
      {
        "t": 573.5,
        "text": "1. Each midpoint m represents its class",
        "tone": "teal"
      },
      {
        "t": 584.5,
        "text": "2. Multiply each squared gap by f",
        "tone": "teal"
      },
      {
        "t": 592.0,
        "text": "3. Sum f·(m − x̄)², divide by N, press √",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 575.95,
        "text": "Same rule, weighted by f",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 599.44,
    "kind": "cards",
    "heading": "Lucknow Loan Turnaround Table",
    "cards": [
      {
        "t": 599.44,
        "label": "Midpoint 10h",
        "big": "f = 2",
        "sub": "Row 1",
        "tone": "teal"
      },
      {
        "t": 605.0,
        "label": "Midpoint 20h",
        "big": "f = 3",
        "sub": "Row 2",
        "tone": "teal"
      },
      {
        "t": 608.5,
        "label": "Midpoint 30h",
        "big": "f = 3",
        "sub": "Row 3",
        "tone": "gold"
      },
      {
        "t": 612.0,
        "label": "Midpoint 40h",
        "big": "f = 2",
        "sub": "Row 4 · Find Pop SD",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 614.05,
        "text": "Target: Grouped population SD",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 616.6,
    "kind": "calcSum",
    "heading": "Step 1 · Total N & Grouped Mean",
    "given": {
      "t": 616.6,
      "text": "(m, f): (10,2), (20,3), (30,3), (40,2)"
    },
    "steps": [
      {
        "t": 620.5,
        "text": "N = 2 + 3 + 3 + 2 = 10",
        "tone": "teal"
      },
      {
        "t": 628.0,
        "text": "f·m: 20, 60, 90, 80",
        "tone": "teal"
      },
      {
        "t": 637.5,
        "text": "Σf·m = 250 → Mean x̄ = 250 ÷ 10 = 25h",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 642.8,
        "text": "Grouped mean = 250 ÷ 10 = 25",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 647.04,
    "kind": "calcSum",
    "heading": "Step 2 · Midpoint Gaps from 25",
    "given": {
      "t": 647.04,
      "text": "Subtract x̄ = 25 from each midpoint m"
    },
    "steps": [
      {
        "t": 652.0,
        "text": "Row 1: 10 − 25 = −15",
        "tone": "teal"
      },
      {
        "t": 657.0,
        "text": "Row 2: 20 − 25 = −5",
        "tone": "teal"
      },
      {
        "t": 661.0,
        "text": "Row 3: 30 − 25 = +5",
        "tone": "teal"
      },
      {
        "t": 664.5,
        "text": "Row 4: 40 − 25 = +15",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 668.34,
    "kind": "calcSum",
    "heading": "Step 3 · Weighted Squared Gaps f·d²",
    "given": {
      "t": 668.34,
      "text": "Square each gap, then multiply by f"
    },
    "steps": [
      {
        "t": 674.0,
        "text": "Row 1: 15² × 2 = 225 × 2 = 450",
        "tone": "teal"
      },
      {
        "t": 683.0,
        "text": "Row 2: 5² × 3 = 25 × 3 = 75",
        "tone": "teal"
      },
      {
        "t": 690.5,
        "text": "Row 3: 5² × 3 = 25 × 3 = 75",
        "tone": "teal"
      },
      {
        "t": 696.5,
        "text": "Row 4: 15² × 2 = 225 × 2 = 450",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 703.34,
    "kind": "calcSum",
    "heading": "Step 4 · Grouped Variance & Pop SD",
    "given": {
      "t": 703.34,
      "text": "Weighted squares: 450, 75, 75, 450"
    },
    "steps": [
      {
        "t": 707.5,
        "text": "Σf·d² = 450 + 75 + 75 + 450 = 1,050",
        "tone": "teal"
      },
      {
        "t": 716.0,
        "text": "Pop. Variance σ² = 1,050 ÷ 10 = 105",
        "tone": "gold"
      },
      {
        "t": 723.5,
        "text": "Pop. SD σ = √105 = 10.25 hours",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 716.5,
        "text": "Pop variance = 1,050 ÷ 10 = 105",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 729.14,
    "kind": "calcSum",
    "heading": "Grouped Shortcut · Compute Σf·m²",
    "given": {
      "t": 729.14,
      "text": "Formula: Σf·m² − N·x̄²"
    },
    "steps": [
      {
        "t": 738.5,
        "text": "R1: 10²×2 = 200  |  R2: 20²×3 = 1,200",
        "tone": "teal"
      },
      {
        "t": 749.5,
        "text": "R3: 30²×3 = 2,700 | R4: 40²×2 = 3,200",
        "tone": "teal"
      },
      {
        "t": 761.0,
        "text": "Σf·m² = 7,300",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 744.3,
        "text": "Row 2: 20² × 3 = 1,200",
        "tone": "gold"
      },
      {
        "t": 750.25,
        "text": "Row 3: 30² × 3 = 2,700",
        "tone": "teal"
      },
      {
        "t": 763.05,
        "text": "Total Σ(f·x²) = 7,300",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 766.86,
    "kind": "calcSum",
    "heading": "Shortcut Check & Common Slip",
    "given": {
      "t": 766.86,
      "text": "Σf·m² = 7,300 · N = 10 · x̄ = 25"
    },
    "steps": [
      {
        "t": 771.0,
        "text": "N·x̄² = 10 × 25 × 25 = 6,250",
        "tone": "teal"
      },
      {
        "t": 777.0,
        "text": "7,300 − 6,250 = 1,050 (matches!)",
        "tone": "gold"
      },
      {
        "t": 786.0,
        "text": "Divide by total N (10), never rows (4)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 797.32,
    "kind": "question",
    "heading": "Your Turn · Grouped Pop SD",
    "question": "Table: (10, f=2) · (20, f=6) · (30, f=2)",
    "subPrompt": {
      "t": 806.5,
      "text": "Find Population Standard Deviation (σ)"
    },
    "hold": {
      "start": 814.841,
      "dur": 35.0,
      "end": 849.841,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 808.55,
        "text": "Compute grouped pop SD now",
        "tone": "gold"
      },
      {
        "t": 812.75,
        "text": "Pause and solve on calculator",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 850.06,
    "kind": "calcSum",
    "heading": "Check · Grouped Pop SD",
    "given": {
      "t": 850.06,
      "text": "(10,2), (20,6), (30,2) → N = 10"
    },
    "steps": [
      {
        "t": 855.0,
        "text": "Mean x̄ = 200 ÷ 10 = 20",
        "tone": "teal"
      },
      {
        "t": 863.0,
        "text": "Gaps: −10, 0, +10 → f·d²: 200, 0, 200",
        "tone": "teal"
      },
      {
        "t": 873.0,
        "text": "Σf·d² = 400 → σ² = 400 ÷ 10 = 40",
        "tone": "gold"
      },
      {
        "t": 879.5,
        "text": "Pop. SD σ = √40 = 6.32",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 852.0,
        "text": "Total frequency N = 10",
        "tone": "gold"
      },
      {
        "t": 858.2,
        "text": "Deviations: −10, 0, +10",
        "tone": "teal"
      },
      {
        "t": 866.95,
        "text": "Row 1: 100 × 2 = 200",
        "tone": "gold"
      },
      {
        "t": 870.55,
        "text": "Row 2: 0 × 6 = 0",
        "tone": "teal"
      },
      {
        "t": 874.7,
        "text": "Sum Σ(f·d²) = 400",
        "tone": "gold"
      },
      {
        "t": 877.15,
        "text": "Variance = 400 ÷ 10 = 40",
        "tone": "teal"
      }
    ]
  }
];
