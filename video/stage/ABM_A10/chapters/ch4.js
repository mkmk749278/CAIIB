window.ABM_A10_CHAPTERS = window.ABM_A10_CHAPTERS || {};
window.ABM_A10_CHAPTERS[4] = [
  {
    "t0": 696.53,
    "kind": "cards",
    "heading": "Measuring Risk · Variance & SD",
    "cards": [
      {
        "t": 696.53,
        "accent": "gold",
        "tag": "VARIANCE (σ²)",
        "big": "Squared Swing",
        "sub": "Squared distance",
        "tone": "gold",
        "label": "VARIANCE (σ²)"
      },
      {
        "t": 714.03,
        "accent": "teal",
        "tag": "SD (σ)",
        "big": "√Variance",
        "sub": "In lakh rupees",
        "tone": "teal",
        "label": "SD (σ)"
      }
    ],
    "beats": [
      696.58,
      707.98,
      710.66,
      717.92
    ],
    "subBeats": [
      {
        "t": 707.98,
        "text": "Spread = swing around mean"
      },
      {
        "t": 717.92,
        "text": "Variance = average squared deviation from mean"
      }
    ]
  },
  {
    "t0": 730.27,
    "kind": "cards",
    "heading": "No-x² Calculator Shortcut · Variance",
    "cards": [
      {
        "t": 730.27,
        "accent": "gold",
        "tag": "STEP 1 · E(X²)",
        "big": "∑ x·x·P(x)",
        "sub": "Press x × x × P(x) per row",
        "tone": "gold",
        "label": "STEP 1 · E(X²)"
      },
      {
        "t": 748.65,
        "accent": "teal",
        "tag": "STEP 2 · SUBTRACT",
        "big": "E(X²) − μ²",
        "sub": "Drop mean × mean",
        "tone": "teal",
        "label": "STEP 2 · SUBTRACT"
      }
    ],
    "subBeats": [
      {
        "t": 739.5,
        "text": "Shortcut: find E(X²), square μ, subtract μ²"
      },
      {
        "t": 751.97,
        "text": "Square x first, times p, add, then drop μ²"
      }
    ],
    "beats": [
      730.32,
      752.02
    ]
  },
  {
    "t0": 760.21,
    "kind": "calcSum",
    "heading": "Step 1 · Build E(X²) Row by Row",
    "given": {
      "t": 760.21,
      "text": "E(X) = 3.8 · Squares ≥ 0"
    },
    "steps": [
      {
        "t": 769.21,
        "text": "10 × 10 × 0.30 = 30.0"
      },
      {
        "t": 781.43,
        "text": "Row 2 (x = 4): 4 × 4 × 0.50 = 8.0"
      },
      {
        "t": 789.59,
        "text": "Row 3 (x = −6): 6 × 6 × 0.20 = 7.2"
      },
      {
        "t": 804.11,
        "text": "Sum E(X²): 30.0 + 8.0 + 7.2 = 45.2"
      }
    ],
    "calc": {
      "t": 769.21,
      "t0": 769.21,
      "presses": [
        {
          "t": 773.95,
          "k": "1"
        },
        {
          "t": 774.4,
          "k": "0"
        },
        {
          "t": 774.85,
          "k": "×"
        },
        {
          "t": 775.3,
          "k": "1"
        },
        {
          "t": 775.75,
          "k": "0"
        },
        {
          "t": 776.2,
          "k": "×"
        },
        {
          "t": 776.65,
          "k": "0"
        },
        {
          "t": 777.1,
          "k": "."
        },
        {
          "t": 777.55,
          "k": "3"
        },
        {
          "t": 778,
          "k": "0"
        },
        {
          "t": 778.45,
          "k": "="
        },
        {
          "t": 782.45,
          "k": "4"
        },
        {
          "t": 782.9,
          "k": "×"
        },
        {
          "t": 783.35,
          "k": "4"
        },
        {
          "t": 783.8,
          "k": "×"
        },
        {
          "t": 784.25,
          "k": "0"
        },
        {
          "t": 784.7,
          "k": "."
        },
        {
          "t": 785.15,
          "k": "5"
        },
        {
          "t": 785.6,
          "k": "0"
        },
        {
          "t": 786.05,
          "k": "="
        },
        {
          "t": 791.49,
          "k": "6"
        },
        {
          "t": 791.94,
          "k": "×"
        },
        {
          "t": 792.39,
          "k": "6"
        },
        {
          "t": 792.84,
          "k": "×"
        },
        {
          "t": 793.29,
          "k": "0"
        },
        {
          "t": 793.74,
          "k": "."
        },
        {
          "t": 794.19,
          "k": "2"
        },
        {
          "t": 794.64,
          "k": "0"
        },
        {
          "t": 795.09,
          "k": "="
        },
        {
          "t": 806.41,
          "k": "3"
        },
        {
          "t": 806.86,
          "k": "0"
        },
        {
          "t": 807.31,
          "k": "+"
        },
        {
          "t": 807.76,
          "k": "8"
        },
        {
          "t": 808.21,
          "k": "+"
        },
        {
          "t": 808.66,
          "k": "7"
        },
        {
          "t": 809.11,
          "k": "."
        },
        {
          "t": 809.56,
          "k": "2"
        },
        {
          "t": 810.01,
          "k": "="
        }
      ]
    },
    "beats": [
      760.26,
      766.22,
      769.26,
      779.68,
      781.48,
      787.86,
      789.64,
      796.94,
      804.16,
      812.72
    ],
    "subBeats": [
      {
        "t": 766.22,
        "text": "Recall mean μ = E(X) = ₹3.8 lakh"
      },
      {
        "t": 779.68,
        "text": "Row 1 (Boom): 10×10×0.30 = 30.0"
      },
      {
        "t": 787.86,
        "text": "Row 2 (Normal): 4×4×0.50 = 8.0"
      },
      {
        "t": 796.94,
        "text": "Row 3 (Downturn): (−6)²×0.20 = 7.2"
      },
      {
        "t": 812.72,
        "text": "That is E of X squared."
      }
    ]
  },
  {
    "t0": 814.89,
    "kind": "calcSum",
    "heading": "Steps 2–4 · Variance & SD (Lucknow)",
    "given": {
      "t": 814.89,
      "text": "E(X²) = 45.2  ·  Mean μ = 3.8"
    },
    "steps": [
      {
        "t": 814.89,
        "text": "3.8 × 3.8 = 14.44"
      },
      {
        "t": 823.89,
        "text": "45.2 − 14.44 = 30.76"
      },
      {
        "t": 833.11,
        "text": "Step 4 · Press √: √30.76 = ₹5.55 L"
      },
      {
        "t": 845.55,
        "label": "Risk verdict",
        "val": "SD ₹5.55L > Mean ₹3.8L",
        "text": "Risk: SD ₹5.55L > Mean ₹3.8L",
        "text2At": 853.8,
        "text2": "High volatility → tight credit cap"
      }
    ],
    "calc": {
      "t": 814.89,
      "t0": 814.89,
      "presses": [
        {
          "t": 817.13,
          "k": "3"
        },
        {
          "t": 817.58,
          "k": "."
        },
        {
          "t": 818.03,
          "k": "8"
        },
        {
          "t": 818.48,
          "k": "×"
        },
        {
          "t": 818.93,
          "k": "3"
        },
        {
          "t": 819.38,
          "k": "."
        },
        {
          "t": 819.83,
          "k": "8"
        },
        {
          "t": 820.28,
          "k": "="
        },
        {
          "t": 827.09,
          "k": "4"
        },
        {
          "t": 827.54,
          "k": "5"
        },
        {
          "t": 827.99,
          "k": "."
        },
        {
          "t": 828.44,
          "k": "2"
        },
        {
          "t": 828.89,
          "k": "−"
        },
        {
          "t": 829.34,
          "k": "1"
        },
        {
          "t": 829.79,
          "k": "4"
        },
        {
          "t": 830.24,
          "k": "."
        },
        {
          "t": 830.69,
          "k": "4"
        },
        {
          "t": 831.14,
          "k": "4"
        },
        {
          "t": 831.59,
          "k": "="
        }
      ]
    },
    "beats": [
      814.94,
      821.86,
      823.94,
      833.16,
      836.72,
      845.6,
      856.88
    ],
    "subBeats": [
      {
        "t": 821.86,
        "text": "Jot down 14.44 (3.8²)"
      },
      {
        "t": 836.72,
        "text": "√30.76 → SD = ₹5.55 L"
      },
      {
        "t": 846,
        "text": "Swing ₹5.55 L > mean ₹3.8 L"
      },
      {
        "t": 854,
        "text": "High volatility → credit cap"
      }
    ]
  },
  {
    "t0": 861.87,
    "kind": "question",
    "heading": "Board Table · Daily ATM Outages",
    "question": "X=0(0.25), 1(0.15), 2(0.20), 3(0.40). Find E(X), Var, SD:",
    "options": [
      {
        "k": "A",
        "text": "Check ∑P(x) = 1 first",
        "t": 884.25,
        "correct": true
      },
      {
        "k": "B",
        "text": "Then E(X), E(X²), Var, √Var",
        "t": 887.97,
        "correct": false
      }
    ],
    "hold": {
      "start": 892.7,
      "end": 917.7,
      "dur": 25
    },
    "correct": "A",
    "beats": [
      861.92,
      869.08,
      890.28,
      918,
      920.58
    ],
    "subBeats": [
      {
        "t": 869.08,
        "text": "0(0.25), 1(0.15), 2(0.20), 3(0.40)"
      },
      {
        "t": 876.5,
        "text": "Check ∑P(x) = 1 first"
      },
      {
        "t": 884,
        "text": "Find E(X), Var & SD"
      },
      {
        "t": 920.58,
        "text": "Sum: 0.25+0.15+0.20+0.40 = 1.00"
      }
    ],
    "revealAt": 917.95,
    "answer": "∑P(x) = 0.25 + 0.15 + 0.20 + 0.40 = 1.00",
    "answer2": "Valid table! Now compute E(X), Variance, and SD",
    "answer2At": 922.95
  },
  {
    "t0": 931.85,
    "kind": "calcSum",
    "heading": "Solution · Daily ATM Outages",
    "given": {
      "t": 931.85,
      "text": "0(0.25) · 1(0.15) · 2(0.20) · 3(0.40)"
    },
    "steps": [
      {
        "t": 931.85,
        "label": "E(X) = ∑ x·P(x)",
        "val": "0 + 0.15 + 0.40 + 1.20 = 1.75",
        "text": "E(X): 0(0.25)=0 · 1(0.15)=0.15",
        "text2At": 940,
        "text2": "2(0.20)=0.40 · 3(0.40)=1.20",
        "text3At": 948,
        "text3": "E(X) = 0.15+0.40+1.20 = 1.75"
      },
      {
        "t": 956.93,
        "label": "E(X²) = ∑ x²·P(x)",
        "val": "0 + 0.15 + 0.80 + 3.60 = 4.55",
        "text": "E(X²): 0²(0.25)=0 · 1²(0.15)=0.15",
        "text2At": 966.5,
        "text2": "2²(0.20)=0.80 · 3²(0.40)=3.60",
        "text3At": 976.34,
        "text3": "E(X²) = 0.15+0.80+3.60 = 4.55"
      },
      {
        "t": 983.95,
        "text": "4.55 − 3.0625 = 1.4875"
      },
      {
        "t": 1000.83,
        "label": "SD = √1.4875",
        "val": "1.2196 ≈ 1.22 outages",
        "text": "SD = √1.4875 ≈ 1.22 outages",
        "text2At": 1009.5,
        "text2": "SD ≈ 1.22 (basic calc only)"
      }
    ],
    "calc": {
      "t": 983.95,
      "t0": 983.95,
      "presses": [
        {
          "t": 985.87,
          "k": "1"
        },
        {
          "t": 986.32,
          "k": "."
        },
        {
          "t": 986.77,
          "k": "7"
        },
        {
          "t": 987.22,
          "k": "5"
        },
        {
          "t": 987.67,
          "k": "×"
        },
        {
          "t": 988.12,
          "k": "1"
        },
        {
          "t": 988.57,
          "k": "."
        },
        {
          "t": 989.02,
          "k": "7"
        },
        {
          "t": 989.47,
          "k": "5"
        },
        {
          "t": 989.92,
          "k": "="
        },
        {
          "t": 993.35,
          "k": "4"
        },
        {
          "t": 993.8,
          "k": "."
        },
        {
          "t": 994.25,
          "k": "5"
        },
        {
          "t": 994.7,
          "k": "5"
        },
        {
          "t": 995.15,
          "k": "−"
        },
        {
          "t": 995.6,
          "k": "3"
        },
        {
          "t": 996.05,
          "k": "."
        },
        {
          "t": 996.5,
          "k": "0"
        },
        {
          "t": 996.95,
          "k": "6"
        },
        {
          "t": 997.4,
          "k": "2"
        },
        {
          "t": 997.85,
          "k": "5"
        },
        {
          "t": 998.3,
          "k": "="
        }
      ]
    },
    "beats": [
      931.9,
      948,
      956.98,
      976.34,
      984,
      1000.88,
      1011.36
    ],
    "subBeats": [
      {
        "t": 932.5,
        "text": "E(X): 0×0.25=0 · 1×0.15=0.15"
      },
      {
        "t": 940,
        "text": "2×0.20=0.40 · 3×0.40=1.20"
      },
      {
        "t": 948,
        "text": "Sum E(X) = 1.75 outages/day"
      },
      {
        "t": 957.5,
        "text": "E(X²): 0²×0.25=0 · 1²×0.15=0.15"
      },
      {
        "t": 966.5,
        "text": "2²×0.20=0.80 · 3²×0.40=3.60"
      },
      {
        "t": 976.34,
        "text": "Sum E(X²) = 4.55"
      },
      {
        "t": 984.5,
        "text": "Var = 4.55 − 1.75² = 1.4875"
      },
      {
        "t": 992.5,
        "text": "4.55 − 3.0625 = 1.4875 (Variance)"
      },
      {
        "t": 1001.2,
        "text": "√1.4875 = 1.2196 ≈ 1.22"
      },
      {
        "t": 1009.5,
        "text": "Basic calc: no brackets/x² key"
      }
    ]
  },
  {
    "t0": 1018.75,
    "kind": "cards",
    "heading": "Exam Extension · Standard Error (SE)",
    "cards": [
      {
        "t": 1018.75,
        "accent": "gold",
        "tag": "FORMULA",
        "big": "SD ÷ √n",
        "sub": "Spread of sample mean",
        "tone": "gold",
        "label": "FORMULA"
      },
      {
        "t": 1033.41,
        "accent": "teal",
        "tag": "40-DAY AVERAGE",
        "big": "0.1928",
        "sub": "1.2196 ÷ 6.3246",
        "tone": "teal",
        "label": "40-DAY AVERAGE"
      }
    ],
    "beats": [
      1018.8
    ],
    "subBeats": [
      {
        "t": 1026,
        "text": "SE = SD ÷ √40 = 1.2196 ÷ 6.3246 = 0.1928"
      }
    ]
  },
  {
    "t0": 1040.728,
    "kind": "cards",
    "heading": "Single Yes/No Trial · Bernoulli",
    "cards": [
      {
        "t": 1040.728,
        "accent": "gold",
        "tag": "MEAN = p",
        "tone": "gold",
        "label": "MEAN = p",
        "body": "0.80 · Yes (1) = 0.80 · No (0) = 0.20"
      },
      {
        "t": 1059.63,
        "accent": "teal",
        "tag": "VARIANCE = p × q",
        "big": "0.16",
        "sub": "0.80 × 0.20 = 0.16",
        "tone": "teal",
        "label": "VARIANCE = p × q"
      }
    ],
    "subBeats": [
      {
        "t": 1049.08,
        "text": "Single deposit renewal: p = 0.80, q = 0.20"
      },
      {
        "t": 1057.1,
        "text": "Code 1 for yes (p) and 0 for no (q)"
      },
      {
        "t": 1065.67,
        "text": "One times one is still one"
      },
      {
        "t": 1071.64,
        "text": "Var = 0.80 − 0.80² = 0.80 − 0.64 = 0.16"
      },
      {
        "t": 1081.11,
        "text": "Shortcut: Var = p × q (chance yes × chance no)"
      },
      {
        "t": 1088.9,
        "text": "Fast Bernoulli check: Var = p × q"
      },
      {
        "t": 1097.07,
        "text": "One yes-or-no trial = Bernoulli trial"
      }
    ],
    "beats": [
      1040.778,
      1049.08,
      1057.1,
      1059.68,
      1065.67,
      1071.64,
      1081.16,
      1088.9,
      1097.12
    ]
  }
];
