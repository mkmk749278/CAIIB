window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[6] = [
  {
    "t0": 1256.69,
    "kind": "cards",
    "heading": "Empirical Relation · Moderately Skewed",
    "cards": [
      {
        "t": 1256.69,
        "label": "No Table",
        "big": "Mean, Median",
        "sub": "Mode estimate",
        "tone": "neutral"
      },
      {
        "t": 1267.5,
        "label": "Condition",
        "big": "Moderate Skew",
        "sub": "Gentle lean",
        "tone": "teal"
      },
      {
        "t": 1278.5,
        "label": "Gap",
        "big": "x̄ − Mode",
        "sub": "≈ 3(x̄ − M)",
        "tone": "teal"
      },
      {
        "t": 1290.9,
        "label": "Formula",
        "big": "3M − 2x̄",
        "sub": "Mode",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1298.59,
    "kind": "cards",
    "heading": "Estimate Only · Lucknow Table Check",
    "cards": [
      {
        "t": 1298.59,
        "label": "Warning",
        "big": "Estimate Only",
        "sub": "Not exact",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1310,
        "label": "Lucknow",
        "big": "x̄=28.38, M=28.15",
        "sub": "80 loans",
        "tone": "neutral"
      },
      {
        "t": 1321.5,
        "label": "Formula",
        "big": "₹27.69L",
        "sub": "Actual ₹26.67L",
        "tone": "teal"
      },
      {
        "t": 1332,
        "label": "Result",
        "big": "Close Match",
        "sub": "Estimate",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1341,
    "kind": "cards",
    "heading": "Exam Rule · Exact Weight Order",
    "cards": [
      {
        "t": 1341,
        "label": "Exact Order",
        "big": "3 Median − 2 Mean",
        "sub": "Keep weights fixed",
        "tone": "gold"
      },
      {
        "t": 1348,
        "label": "Never Swap",
        "big": "Not 2M − 3x̄",
        "sub": "Common exam trap",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1351.44,
    "kind": "calcSum",
    "heading": "Solving Backwards for Median",
    "steps": [
      {
        "t": 1351.44,
        "text": "Given: Mean = 30,  Mode = 24",
        "tone": "neutral"
      },
      {
        "t": 1360.97,
        "text": "3 Median = Mode + 2 Mean = 84",
        "tone": "teal"
      },
      {
        "t": 1367.96,
        "text": "Result: Median = 84 ÷ 3 = 28",
        "tone": "gold",
        "result": true
      },
      {
        "t": 1374.5,
        "text": "24 < 28 < 30 (closer to Mean 30)",
        "tone": "teal"
      },
      {
        "t": 1383,
        "text": "2 steps from Mean, 4 from Mode ✓",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1359.94,
        "text": "3 Median = 24 + 60",
        "tone": "gold"
      },
      {
        "t": 1368.44,
        "text": "84 ÷ 3 = 28",
        "tone": "teal"
      },
      {
        "t": 1373.4,
        "text": "Between 24 and 30 ✓",
        "tone": "gold"
      },
      {
        "t": 1381.9,
        "text": "2 steps and 4 steps",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1390.24,
    "kind": "question",
    "heading": "Your Turn · Empirical Median",
    "question": "Mean = 18, Mode = 12 (moderately skewed)",
    "subPrompt": {
      "t": 1392.74,
      "text": "Find Median using 3 Median = Mode + 2 Mean"
    },
    "hold": {
      "start": 1401.018,
      "dur": 15,
      "end": 1416.018
    },
    "foots": [
      {
        "t": 1398.61,
        "text": "Use Mode = 3 Median − 2 Mean",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1416.38,
    "kind": "calcSum",
    "heading": "Check · Empirical Median",
    "steps": [
      {
        "t": 1416.38,
        "text": "Compute: 3 Median = 12 + 36 = 48",
        "tone": "teal"
      },
      {
        "t": 1424.79,
        "text": "Result: Median = 48 ÷ 3 = 16",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1424.88,
        "text": "16 is 2 steps from 18",
        "tone": "gold"
      },
      {
        "t": 1429.5,
        "text": "… and 4 steps from 12 ✓",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1433.92,
    "kind": "list",
    "heading": "Kota Case · 60 Overdrafts (₹L · f · cf)",
    "items": [
      {
        "t": 1433.92,
        "text": "1–10:  f = 4  |  cf = 4",
        "tone": "neutral"
      },
      {
        "t": 1450.33,
        "text": "11–20:  f = 12  |  cf = 16",
        "tone": "neutral"
      },
      {
        "t": 1454.92,
        "text": "21–30:  f = 20  |  cf = 36",
        "tone": "gold"
      },
      {
        "t": 1459.72,
        "text": "31–40:  f = 18  |  cf = 54",
        "tone": "teal"
      },
      {
        "t": 1463.89,
        "text": "41–50:  f = 6  |  cf = 60",
        "tone": "neutral"
      }
    ],
    "foots": [
      {
        "t": 1442.42,
        "text": "Inclusive lakh brackets",
        "tone": "gold"
      },
      {
        "t": 1450.92,
        "text": "60 accounts in total",
        "tone": "teal"
      },
      {
        "t": 1459.42,
        "text": "cf climbs from 4 to 60",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1467.82,
    "kind": "question",
    "heading": "Kota Q1 · True Lower Boundary",
    "question": "N/2 = 30 lands in inclusive 21–30. True L?",
    "subPrompt": {
      "t": 1470.32,
      "text": "Watch the gap between 20 and 21"
    },
    "hold": {
      "start": 1479.338,
      "dur": 5,
      "end": 1484.338
    },
    "foots": [
      {
        "t": 1476.32,
        "text": "Which L goes into the formula?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1484.68,
    "kind": "cards",
    "heading": "Kota Q1 Answer · True Lower Boundary",
    "cards": [
      {
        "t": 1484.68,
        "label": "True L",
        "big": "₹20.5 lakh",
        "sub": "21 − 0.5 adjustment",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1495.38,
        "label": "Avoid Trap",
        "big": "Not ₹21L",
        "sub": "Pushes answer +0.5L high",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1493.18,
        "text": "21 − 0.5 = 20.5",
        "tone": "gold"
      },
      {
        "t": 1497.21,
        "text": "Raw 21 is half a lakh too high",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1504.82,
    "kind": "question",
    "heading": "Kota Q2 · Grouped Median",
    "question": "L=20.5, h=10, N/2=30, cf=16, f=20",
    "subPrompt": {
      "t": 1507.32,
      "text": "Calculate grouped median overdraft (₹L)"
    },
    "hold": {
      "start": 1522.948,
      "dur": 40,
      "end": 1562.948
    },
    "foots": [
      {
        "t": 1509.09,
        "text": "True lower boundary L = 20.5",
        "tone": "gold"
      },
      {
        "t": 1513.31,
        "text": "Preceding cf = 16; f = 20",
        "tone": "teal"
      },
      {
        "t": 1518.79,
        "text": "Find grouped median (₹ lakh)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1563.3,
    "kind": "calcSum",
    "heading": "Kota Q2 Answer · Grouped Median",
    "steps": [
      {
        "t": 1563.3,
        "text": "(30 − 16) ÷ 20 = 0.7",
        "tone": "teal"
      },
      {
        "t": 1573.09,
        "text": "Result: 20.5 + 0.7 × 10 = ₹27.5L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1571.8,
        "text": "0.7 × 10 = 7 · 7 + 20.5 = 27.5",
        "tone": "gold"
      },
      {
        "t": 1580.3,
        "text": "28.0 comes from raw 21",
        "tone": "teal"
      },
      {
        "t": 1582.32,
        "text": "cf = 36 gives a negative number",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1591.8,
    "kind": "question",
    "heading": "Kota Q3 · Grouped Mode",
    "question": "L=20.5, h=10, f1=20, f0=12, f2=18",
    "subPrompt": {
      "t": 1594.3,
      "text": "Calculate grouped mode overdraft (₹L)"
    },
    "hold": {
      "start": 1606.928,
      "dur": 40,
      "end": 1646.928
    },
    "foots": [
      {
        "t": 1600.37,
        "text": "f0 = 12; f2 = 18",
        "tone": "gold"
      },
      {
        "t": 1604.71,
        "text": "Find grouped mode (₹ lakh)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1647.18,
    "kind": "calcSum",
    "heading": "Kota Q3 Answer · Grouped Mode",
    "steps": [
      {
        "t": 1647.18,
        "text": "(20−12) ÷ (40−12−18) = 8 ÷ 10",
        "tone": "teal"
      },
      {
        "t": 1657.73,
        "text": "Result: 20.5 + 0.8 × 10 = ₹28.5L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1655.68,
        "text": "8 ÷ 10 × 10 + 20.5 = 28.5",
        "tone": "gold"
      },
      {
        "t": 1665.64,
        "text": "29.0 forgets the true boundary",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1674.12,
    "kind": "question",
    "heading": "Kota Q4 · Empirical Mode",
    "question": "Mean = ₹32L, Median = ₹29L",
    "subPrompt": {
      "t": 1676.62,
      "text": "Estimate Mode = 3 Median − 2 Mean"
    },
    "hold": {
      "start": 1687.268,
      "dur": 15,
      "end": 1702.268
    },
    "foots": [
      {
        "t": 1682.62,
        "text": "Median = ₹29 lakh",
        "tone": "gold"
      },
      {
        "t": 1684.73,
        "text": "Estimate Mode = 3M − 2Mean",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1702.43,
    "kind": "calcSum",
    "heading": "Kota Q4 Answer · Empirical Mode",
    "steps": [
      {
        "t": 1702.43,
        "text": "Formula: 3(29) − 2(32) = 87 − 64",
        "tone": "teal"
      },
      {
        "t": 1711.03,
        "text": "Result: Mode ≈ ₹23 lakh",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1710.93,
        "text": "Watch two traps",
        "tone": "gold"
      },
      {
        "t": 1713.35,
        "text": "Mean and median swapped: 38",
        "tone": "teal"
      },
      {
        "t": 1716.19,
        "text": "Weights swapped: −38",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1721.98,
    "kind": "question",
    "heading": "Kota Q5 · Open-Ended Top Slab",
    "question": "Slab > ₹50L holds ₹2 Cr outlier. Mean or Median?",
    "subPrompt": {
      "t": 1724.48,
      "text": "Which average works cleanly?"
    },
    "hold": {
      "start": 1740.328,
      "dur": 5,
      "end": 1745.328
    },
    "foots": [
      {
        "t": 1730.48,
        "text": "Top slab has no upper limit",
        "tone": "gold"
      },
      {
        "t": 1733.13,
        "text": "Compare Mean vs Median",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1745.58,
    "kind": "cards",
    "heading": "Kota Q5 Answer · Open-Ended Slab",
    "cards": [
      {
        "t": 1745.58,
        "label": "Choose",
        "big": "Median",
        "sub": "Needs only position & CF",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1755.7,
        "label": "Avoid",
        "big": "Mean",
        "sub": "Needs finite midpoints",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1746.97,
        "text": "Median ignores extreme open ends",
        "tone": "gold"
      },
      {
        "t": 1755.47,
        "text": "Mean needs a midpoint in every slab",
        "tone": "teal"
      }
    ]
  }
];
