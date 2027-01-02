window.ABM_A14_CHAPTERS = window.ABM_A14_CHAPTERS || {};
window.ABM_A14_CHAPTERS[3] = [
  {
    "t0": 985.25,
    "kind": "cards",
    "heading": "Parameter vs Statistic",
    "cards": [
      {
        "t": 985.25,
        "label": "Population (P)",
        "big": "Parameter",
        "sub": "How much to trust x̄?",
        "tone": "gold",
        "cues": [
          {
            "t": 996.97,
            "text": "Parameter vs Statistic"
          },
          {
            "t": 1007.01,
            "text": "All 2,000 loans → Parameter"
          },
          {
            "t": 1017.4,
            "text": "Mean μ · SD σ"
          }
        ]
      },
      {
        "t": 1024.07,
        "label": "Sample (S)",
        "big": "Statistic",
        "sub": "100 loans → Statistic",
        "tone": "teal",
        "highlightAt": 1024.07,
        "cues": [
          {
            "t": 1034.0,
            "text": "Mean x̄ · SD s"
          },
          {
            "t": 1039.51,
            "text": "P with P · S with S"
          }
        ]
      }
    ]
  },
  {
    "t0": 1048.15,
    "kind": "cards",
    "heading": "Sampling Distribution of x̄",
    "cards": [
      {
        "t": 1048.15,
        "label": "Sample Means",
        "big": "x̄ Wobbles",
        "sub": "Alka gets ₹12.4 L",
        "tone": "gold",
        "cues": [
          {
            "t": 1057.0,
            "text": "Dheeraj gets ₹11.8 L"
          },
          {
            "t": 1064.65,
            "text": "Plot all samples of n=100"
          },
          {
            "t": 1074.6,
            "text": "Sampling Distribution of x̄"
          }
        ]
      },
      {
        "t": 1083.59,
        "label": "2 Properties",
        "big": "E(x̄) = μ",
        "sub": "2 remarkable properties",
        "tone": "teal",
        "highlightAt": 1083.59,
        "cues": [
          {
            "t": 1087.6,
            "text": "Center E(x̄) = true μ"
          },
          {
            "t": 1097.0,
            "text": "Unbiased estimator of μ"
          },
          {
            "t": 1102.15,
            "text": "Narrower spread than loans"
          },
          {
            "t": 1106.5,
            "text": "Averages smooth extremes"
          }
        ]
      }
    ]
  },
  {
    "t0": 1114.89,
    "kind": "calcSum",
    "heading": "Standard Error (SE) · Formula",
    "given": {
      "t": 1114.89,
      "text": "SE = SD of the sampling distribution"
    },
    "steps": [
      {
        "t": 1123.09,
        "text": "Infinite / WR: SE = σ ÷ √n",
        "text2": "If σ unknown: SE ≈ s ÷ √n",
        "text2At": 1137.0,
        "tone": "gold"
      },
      {
        "t": 1145.03,
        "text": "Finite pop (n > 5% N): FPC shrinks SE",
        "text2": "Infinite = no FPC · Finite = may need FPC",
        "text2At": 1155.0,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1163.17,
    "kind": "cards",
    "heading": "Standard Deviation vs Standard Error",
    "cards": [
      {
        "t": 1163.17,
        "label": "SD (σ)",
        "big": "1 File",
        "sub": "Key exam distinction",
        "tone": "coral",
        "cues": [
          {
            "t": 1172.27,
            "text": "Loan scatter · fixed with n"
          }
        ]
      },
      {
        "t": 1183.8,
        "label": "SE (σ÷√n)",
        "big": "Sample Mean",
        "sub": "x̄ wobble · shrinks with n",
        "tone": "teal",
        "highlightAt": 1183.8
      }
    ]
  },
  {
    "t0": 1194.31,
    "kind": "calcSum",
    "heading": "Worked Sum · Standard Error",
    "given": {
      "t": 1194.31,
      "text": "Gomti Bank daily deposits",
      "cues": [
        {
          "t": 1198.5,
          "text": "σ = ₹36 L · Sample n = 81 days"
        },
        {
          "t": 1207.7,
          "text": "Infinite pop → Find SE of x̄"
        }
      ]
    },
    "steps": [
      {
        "t": 1212.13,
        "text": "Calculator: take √n first",
        "text2": "81 [√] = 9",
        "text2At": 1217.0,
        "text3": "36 ÷ 9 = ₹4 L",
        "text3At": 1221.8,
        "tone": "gold"
      },
      {
        "t": 1226.57,
        "text": "Check via variance:",
        "text2": "36 × 36 = 1,296",
        "text2At": 1232.0,
        "text3": "1,296 ÷ 81 = 16",
        "text3At": 1237.8,
        "tone": "neutral"
      },
      {
        "t": 1241.0,
        "text": "16 [√] = ₹4 L ✓",
        "tone": "teal"
      },
      {
        "t": 1246.39,
        "text": "Day swing ₹36 L → 81-day avg ₹4 L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1258.79,
    "kind": "calcSum",
    "heading": "Your Turn · Standard Error",
    "given": {
      "t": 1258.79,
      "text": "Your turn on the calculator:",
      "cues": [
        {
          "t": 1261.2,
          "text": "Zone loans: σ = ₹45 L · n = 225"
        }
      ]
    },
    "prompt": {
      "t": 1273.2,
      "text": "Compute SE of the sample mean",
      "until": 1290.73
    },
    "steps": [
      {
        "t": 1290.73,
        "text": "Check key presses:",
        "text2": "225 [√] = 15",
        "text2At": 1293.0,
        "text3": "45 ÷ 15 = ₹3 L",
        "text3At": 1297.7,
        "tone": "teal"
      },
      {
        "t": 1303.03,
        "text": "Check: 15 × 3 = 45 ✓",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1275.454,
      "end": 1290.454,
      "dur": 15.0
    }
  },
  {
    "t0": 1308.27,
    "kind": "cards",
    "heading": "Exam Trap · Extra Sample Mean",
    "cards": [
      {
        "t": 1308.27,
        "label": "Distractor",
        "big": "x̄ = ₹80 L",
        "sub": "Given with σ and n",
        "tone": "coral"
      },
      {
        "t": 1320.77,
        "label": "Rule",
        "big": "Ignore x̄",
        "sub": "Do not get distracted",
        "tone": "teal",
        "highlightAt": 1320.77,
        "cues": [
          {
            "t": 1324.2,
            "text": "SE needs only σ and n"
          }
        ]
      }
    ]
  },
  {
    "t0": 1332.2,
    "kind": "calcSum",
    "heading": "Halving Standard Error · The 4× Rule",
    "given": {
      "t": 1332.2,
      "text": "n = 36, σ = ₹24 L → SE = ₹4 L",
      "cues": [
        {
          "t": 1340.5,
          "text": "24 ÷ √36 = 24 ÷ 6 = ₹4 L"
        },
        {
          "t": 1348.14,
          "text": "Goal: halve SE to ₹2 L"
        },
        {
          "t": 1356.3,
          "text": "Farooq guesses 2× (n = 72)"
        }
      ]
    },
    "steps": [
      {
        "t": 1362.32,
        "text": "Test n = 72:",
        "text2": "72 [√] ≈ 8.4853",
        "text2At": 1365.4,
        "text3": "24 ÷ 8.4853 = ₹2.83 L ≠ ₹2 L",
        "text3At": 1371.0,
        "tone": "coral"
      },
      {
        "t": 1379.5,
        "text": "Why did 2× fail?",
        "text2": "n sits inside √ in denominator",
        "text2At": 1382.8,
        "text3": "2× n divides SE only by √2",
        "text3At": 1387.8,
        "tone": "neutral"
      },
      {
        "t": 1393.92,
        "text": "Need 2² = 4× inside √",
        "text2": "36 × 4 = 144 files",
        "text2At": 1401.6,
        "text3": "24 ÷ √144 = 24 ÷ 12 = ₹2 L ✓",
        "text3At": 1405.8,
        "tone": "teal"
      },
      {
        "t": 1413.3,
        "text": "4× files to halve SE",
        "text2": "Cut SE ÷ m → n × m²",
        "text2At": 1418.9,
        "text3": "Trap: picking 72 instead of 144",
        "text3At": 1426.2,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1438.18,
    "kind": "calcSum",
    "heading": "Your Turn · Halving Standard Error",
    "given": {
      "t": 1438.18,
      "text": "Test the 4× rule:",
      "cues": [
        {
          "t": 1440.3,
          "text": "n = 49 accounts → SE = ₹8 L"
        }
      ]
    },
    "prompt": {
      "t": 1445.0,
      "text": "How many accounts for SE = ₹4 L?",
      "until": 1461.14
    },
    "steps": [
      {
        "t": 1461.14,
        "text": "4× rule: 49 × 4 = 196 accounts",
        "tone": "teal"
      },
      {
        "t": 1469.28,
        "text": "Implied σ = 8 × √49 = 56",
        "text2": "(56 ÷ 4)² = 14² = 196 ✓",
        "text2At": 1480.5,
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1450.891,
      "end": 1460.891,
      "dur": 10.0
    }
  },
  {
    "t0": 1490.32,
    "kind": "calcSum",
    "heading": "Standard Error of a Proportion",
    "given": {
      "t": 1490.32,
      "text": "So far: averages in rupees",
      "cues": [
        {
          "t": 1493.6,
          "text": "Yes/No: overdue or not?"
        },
        {
          "t": 1499.0,
          "text": "Proportion p = share of Yes"
        },
        {
          "t": 1503.4,
          "text": "q = 1 − p (the rest)"
        }
      ]
    },
    "steps": [
      {
        "t": 1506.62,
        "text": "SE(p) = √(p × q ÷ n)",
        "text2": "Tested in past CAIIB exams",
        "text2At": 1514.4,
        "tone": "gold"
      },
      {
        "t": 1518.02,
        "text": "20% of 100 files overdue",
        "text2": "p = 0.2, q = 0.8",
        "text2At": 1522.8,
        "text3": "0.2×0.8 = 0.16 → ÷100 = 0.0016",
        "text3At": 1527.6,
        "tone": "neutral"
      },
      {
        "t": 1536.0,
        "text": "√0.0016 = 0.04 (4%)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1542.94,
    "kind": "calcSum",
    "heading": "Your Turn · SE of a Proportion",
    "given": {
      "t": 1542.94,
      "text": "Your turn:",
      "cues": [
        {
          "t": 1544.8,
          "text": "p = 30% (0.3) · q = 0.7 · n = 84"
        }
      ]
    },
    "prompt": {
      "t": 1548.2,
      "text": "Find SE of the proportion",
      "until": 1569.14
    },
    "steps": [
      {
        "t": 1569.14,
        "text": "0.3 × 0.7 = 0.21",
        "text2": "0.21 ÷ 84 = 0.0025",
        "text2At": 1573.8,
        "tone": "gold"
      },
      {
        "t": 1577.8,
        "text": "√0.0025 = 0.05 (5%)",
        "text2": "0.0025 means you forgot √!",
        "text2At": 1581.5,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1550.621,
      "end": 1568.621,
      "dur": 18.0
    }
  }
];
