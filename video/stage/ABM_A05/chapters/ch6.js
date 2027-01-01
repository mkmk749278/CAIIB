window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[6] = [
  {
    "t0": 1256.69,
    "kind": "cards",
    "heading": "Empirical Relation \u00b7 Moderately Skewed",
    "cards": [
      {
        "t": 1256.69,
        "label": "Core Rule",
        "big": "Mode = 3M \u2212 2x\u0304",
        "sub": "3 Median \u2212 2 Mean",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1298.59,
        "label": "Warning",
        "big": "Estimate Only",
        "sub": "Never an exact law",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1275.95,
        "text": "Mean \u2212 Mode \u2248 3(Mean \u2212 Median)",
        "tone": "teal"
      },
      {
        "t": 1290.51,
        "text": "Rearranged: 3 Median \u2212 2 Mean",
        "tone": "gold"
      },
      {
        "t": 1311.27,
        "text": "Lucknow: est 27.69 vs true 26.67",
        "tone": "neutral"
      },
      {
        "t": 1332.0,
        "text": "Close useful and not identical",
        "tone": "teal"
      },
      {
        "t": 1334.5,
        "text": "Never swap to 2 Median \u2212 3 Mean",
        "tone": "coral"
      },
      {
        "t": 1347.95,
        "text": "Never swap the weights into",
        "tone": "teal"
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
        "label": "Given",
        "text": "Mean = 30,  Mode = 24",
        "tone": "neutral"
      },
      {
        "t": 1360.97,
        "label": "Rearrange",
        "text": "3 Median = Mode + 2 Mean = 84",
        "tone": "teal"
      },
      {
        "t": 1367.96,
        "label": "Result",
        "text": "Median = 84 \u00f7 3 = 28",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1373.4,
        "text": "Sanity check: 1:2 split (2 vs 4)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1390.24,
    "kind": "question",
    "heading": "Your Turn \u00b7 Empirical Median",
    "question": "Mean = 18, Mode = 12 (moderately skewed)",
    "subPrompt": {
      "t": 1392.74,
      "text": "Find Median using 3 Median = Mode + 2 Mean"
    },
    "hold": {
      "start": 1401.018,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1398.61,
        "text": "Using the empirical relation find",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1416.38,
    "kind": "calcSum",
    "heading": "Check \u00b7 Empirical Median",
    "steps": [
      {
        "t": 1416.38,
        "label": "Compute",
        "text": "3 Median = 12 + 36 = 48",
        "tone": "teal"
      },
      {
        "t": 1424.79,
        "label": "Result",
        "text": "Median = 48 \u00f7 3 = 16",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1429.5,
        "text": "Split: 2 from 18, 4 from 12 \u2713",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1433.92,
    "kind": "list",
    "heading": "Kota Case \u00b7 60 Overdrafts (\u20b9L \u00b7 f \u00b7 cf)",
    "items": [
      {
        "t": 1433.92,
        "text": "1\u201310:  f = 4  |  cf = 4",
        "tone": "neutral"
      },
      {
        "t": 1450.33,
        "text": "11\u201320:  f = 12  |  cf = 16",
        "tone": "neutral"
      },
      {
        "t": 1454.92,
        "text": "21\u201330:  f = 20  |  cf = 36",
        "tone": "gold"
      },
      {
        "t": 1459.72,
        "text": "31\u201340:  f = 18  |  cf = 54",
        "tone": "teal"
      },
      {
        "t": 1463.89,
        "text": "41\u201350:  f = 6  |  cf = 60",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1467.82,
    "kind": "question",
    "heading": "Kota Q1 \u00b7 True Lower Boundary",
    "question": "N/2 = 30 lands in inclusive 21\u201330. True L?",
    "subPrompt": {
      "t": 1470.32,
      "text": "Watch the gap between 20 and 21"
    },
    "hold": {
      "start": 1479.338,
      "dur": 5.0
    }
  },
  {
    "t0": 1484.68,
    "kind": "cards",
    "heading": "Kota Q1 Answer \u00b7 True Lower Boundary",
    "cards": [
      {
        "t": 1484.68,
        "label": "True L",
        "big": "\u20b920.5 lakh",
        "sub": "21 \u2212 0.5 adjustment",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1495.38,
        "label": "Avoid Trap",
        "big": "Not \u20b921L",
        "sub": "Pushes answer +0.5L high",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1497.21,
        "text": "Do not plug twenty-one straight",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1504.82,
    "kind": "question",
    "heading": "Kota Q2 \u00b7 Grouped Median",
    "question": "L=20.5, h=10, N/2=30, cf=16, f=20",
    "subPrompt": {
      "t": 1507.32,
      "text": "Calculate grouped median overdraft (\u20b9L)"
    },
    "hold": {
      "start": 1522.948,
      "dur": 40.0
    },
    "foots": [
      {
        "t": 1509.09,
        "text": "The true lower boundary is",
        "tone": "teal"
      },
      {
        "t": 1513.31,
        "text": "The count before the median",
        "tone": "teal"
      },
      {
        "t": 1518.79,
        "text": "Calculate the grouped median",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1563.3,
    "kind": "calcSum",
    "heading": "Kota Q2 Answer \u00b7 Grouped Median",
    "steps": [
      {
        "t": 1563.3,
        "label": "Step 1",
        "text": "(30 \u2212 16) \u00f7 20 = 0.7",
        "tone": "teal"
      },
      {
        "t": 1573.09,
        "label": "Result",
        "text": "20.5 + 0.7 \u00d7 10 = \u20b927.5L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1582.32,
        "text": "Avoid 28.0 (raw 21) or cf=36",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1591.8,
    "kind": "question",
    "heading": "Kota Q3 \u00b7 Grouped Mode",
    "question": "L=20.5, h=10, f1=20, f0=12, f2=18",
    "subPrompt": {
      "t": 1594.3,
      "text": "Calculate grouped mode overdraft (\u20b9L)"
    },
    "hold": {
      "start": 1606.928,
      "dur": 40.0
    },
    "foots": [
      {
        "t": 1600.37,
        "text": "There are twelve just before",
        "tone": "teal"
      },
      {
        "t": 1604.71,
        "text": "Find the grouped mode in",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1647.18,
    "kind": "calcSum",
    "heading": "Kota Q3 Answer \u00b7 Grouped Mode",
    "steps": [
      {
        "t": 1647.18,
        "label": "Fraction",
        "text": "(20\u221212) \u00f7 (40\u221212\u221218) = 8 \u00f7 10",
        "tone": "teal"
      },
      {
        "t": 1657.73,
        "label": "Result",
        "text": "20.5 + 0.8 \u00d7 10 = \u20b928.5L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1665.64,
        "text": "Avoid 29.0 (raw 21) or adding f0+f2",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1674.12,
    "kind": "question",
    "heading": "Kota Q4 \u00b7 Empirical Mode",
    "question": "Mean = \u20b932L, Median = \u20b929L",
    "subPrompt": {
      "t": 1676.62,
      "text": "Estimate Mode = 3 Median \u2212 2 Mean"
    },
    "hold": {
      "start": 1687.268,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1684.73,
        "text": "Estimate the mode using the",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1702.43,
    "kind": "calcSum",
    "heading": "Kota Q4 Answer \u00b7 Empirical Mode",
    "steps": [
      {
        "t": 1702.43,
        "label": "Formula",
        "text": "3(29) \u2212 2(32) = 87 \u2212 64",
        "tone": "teal"
      },
      {
        "t": 1711.03,
        "label": "Result",
        "text": "Mode \u2248 \u20b923 lakh",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1713.35,
        "text": "Swap mean and median and",
        "tone": "teal"
      },
      {
        "t": 1716.19,
        "text": "Swapping gives +38L or \u221238L",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1721.98,
    "kind": "question",
    "heading": "Kota Q5 \u00b7 Open-Ended Top Slab",
    "question": "Slab > \u20b950L holds \u20b92 Cr outlier. Mean or Median?",
    "subPrompt": {
      "t": 1724.48,
      "text": "Which average works cleanly?"
    },
    "hold": {
      "start": 1740.328,
      "dur": 5.0
    },
    "foots": [
      {
        "t": 1733.13,
        "text": "Between the arithmetic mean and",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1745.58,
    "kind": "cards",
    "heading": "Kota Q5 Answer \u00b7 Open-Ended Slab",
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
        "text": "Because the median depends only",
        "tone": "teal"
      }
    ]
  }
];
