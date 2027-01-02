window.ABM_A02_CHAPTERS = window.ABM_A02_CHAPTERS || {};
window.ABM_A02_CHAPTERS[5] = [
  {
    "t0": 1281.983,
    "kind": "freqChart",
    "mode": "histogram",
    "heading": "Diagram 1 · Histogram",
    "xLabel": "Class Boundaries (₹ lakh)",
    "yLabel": "Density",
    "bars": [
      {
        "t": 1295.343,
        "x": 0.06,
        "w": 0.22,
        "h": 0.176,
        "val": "0.3",
        "label": "0–20",
        "tone": "neutral"
      },
      {
        "t": 1298.343,
        "x": 0.28,
        "w": 0.11,
        "h": 0.529,
        "val": "0.9",
        "label": "20–30",
        "tone": "teal"
      },
      {
        "t": 1317.263,
        "x": 0.39,
        "w": 0.11,
        "h": 0.882,
        "val": "1.5",
        "label": "30–40",
        "tone": "gold"
      },
      {
        "t": 1321.263,
        "x": 0.5,
        "w": 0.22,
        "h": 0.706,
        "val": "1.2",
        "label": "40–60",
        "tone": "teal"
      },
      {
        "t": 1325.263,
        "x": 0.72,
        "w": 0.22,
        "h": 0.176,
        "val": "0.3",
        "label": "60–80",
        "tone": "neutral"
      }
    ],
    "foot": {
      "t": 1338.483,
      "text": "Height = Density · Peak = Mode",
      "tone": "gold"
    },
    "beats": [
      1285.303,
      1291.613,
      1299.343,
      1310.273,
      1319.673,
      1328.743,
      1337.303
    ],
    "subBeats": [
      {
        "t": 1289.983,
        "text": "Three frequency diagrams",
        "tone": "gold"
      },
      {
        "t": 1297.983,
        "text": "Histogram: touching bars",
        "tone": "teal"
      },
      {
        "t": 1305.983,
        "text": "Bar charts have gaps",
        "tone": "gold"
      },
      {
        "t": 1313.983,
        "text": "Zero gaps: continuous",
        "tone": "teal"
      },
      {
        "t": 1321.983,
        "text": "Equal width: height = f",
        "tone": "gold"
      },
      {
        "t": 1329.983,
        "text": "Unequal: use density",
        "tone": "teal"
      },
      {
        "t": 1337.983,
        "text": "Tallest peak = Mode",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1340.283,
    "kind": "freqChart",
    "mode": "polygon",
    "heading": "Diagram 2 · Frequency Polygon",
    "xLabel": "Class Marks (Midpoints)",
    "yLabel": "Density",
    "ticks": [
      {
        "x": 0.23,
        "label": "10"
      },
      {
        "x": 0.365,
        "label": "25"
      },
      {
        "x": 0.455,
        "label": "35"
      },
      {
        "x": 0.59,
        "label": "50"
      },
      {
        "x": 0.77,
        "label": "70"
      }
    ],
    "series": [
      {
        "t": 1340.283,
        "tone": "teal",
        "pts": [
          [
            0.05,
            0
          ],
          [
            0.23,
            0.176
          ],
          [
            0.365,
            0.529
          ],
          [
            0.455,
            0.882
          ],
          [
            0.59,
            0.706
          ],
          [
            0.77,
            0.176
          ],
          [
            0.95,
            0
          ]
        ],
        "legend": "Lucknow",
        "legendX": 0.66,
        "legendY": 0.78
      },
      {
        "t": 1356.223,
        "tone": "gold",
        "pts": [
          [
            0.05,
            0
          ],
          [
            0.23,
            0.353
          ],
          [
            0.365,
            0.794
          ],
          [
            0.455,
            0.618
          ],
          [
            0.59,
            0.412
          ],
          [
            0.77,
            0.176
          ],
          [
            0.95,
            0
          ]
        ],
        "legend": "Kanpur",
        "legendX": 0.13,
        "legendY": 0.78
      }
    ],
    "foot": {
      "t": 1360.223,
      "text": "Best for comparing 2+ branches",
      "tone": "gold"
    },
    "beats": [
      1341.173,
      1349.103,
      1357.983,
      1366.903
    ],
    "subBeats": [
      {
        "t": 1348.283,
        "text": "Join class midpoints; close ends to axis",
        "tone": "gold"
      },
      {
        "t": 1356.283,
        "text": "Polygons compare two branches cleanly",
        "tone": "teal"
      },
      {
        "t": 1364.283,
        "text": "Overlapping histogram bars hide each other",
        "tone": "gold"
      },
      {
        "t": 1372.283,
        "text": "Two clean lines compare Lucknow vs Kanpur",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1374.283,
    "kind": "freqChart",
    "mode": "ogive",
    "heading": "Diagram 3 · Dual Ogives",
    "xLabel": "Class Boundaries (₹ lakh)",
    "yLabel": "Cum. Freq",
    "ticks": [
      {
        "x": 0.06,
        "label": "0"
      },
      {
        "x": 0.28,
        "label": "20"
      },
      {
        "x": 0.39,
        "label": "30"
      },
      {
        "x": 0.5,
        "label": "40"
      },
      {
        "x": 0.72,
        "label": "60"
      },
      {
        "x": 0.94,
        "label": "80"
      }
    ],
    "series": [
      {
        "t": 1384.703,
        "tone": "teal",
        "pts": [
          [
            0.06,
            0
          ],
          [
            0.28,
            0.1
          ],
          [
            0.39,
            0.25
          ],
          [
            0.5,
            0.5
          ],
          [
            0.72,
            0.9
          ],
          [
            0.94,
            1
          ]
        ],
        "legend": "Less-than ↑",
        "legendX": 0.74,
        "legendY": 0.6
      },
      {
        "t": 1394.003,
        "tone": "coral",
        "pts": [
          [
            0.06,
            1
          ],
          [
            0.28,
            0.9
          ],
          [
            0.39,
            0.75
          ],
          [
            0.5,
            0.5
          ],
          [
            0.72,
            0.1
          ],
          [
            0.94,
            0
          ]
        ],
        "legend": "More-than ↓",
        "legendX": 0.09,
        "legendY": 0.6
      }
    ],
    "cross": {
      "t": 1402.863,
      "x": 0.5,
      "y": 0.5,
      "label": "Median"
    },
    "foot": {
      "t": 1420.843,
      "text": "Upper ↑ · Lower ↓ · Cross = Median",
      "tone": "gold"
    },
    "beats": [
      1377.163,
      1382.593,
      1388.913,
      1397.923,
      1404.873,
      1409.483,
      1416.333,
      1425.653
    ],
    "subBeats": [
      {
        "t": 1382.283,
        "text": "Ogive: cumulative frequency curve (two types)",
        "tone": "gold"
      },
      {
        "t": 1390.283,
        "text": "Less-than ogive rises on upper boundaries",
        "tone": "teal"
      },
      {
        "t": 1398.283,
        "text": "More-than ogive falls on lower boundaries",
        "tone": "gold"
      },
      {
        "t": 1406.283,
        "text": "Both ogives cross at half total N",
        "tone": "teal"
      },
      {
        "t": 1414.283,
        "text": "Crossing gives Median, never arithmetic mean",
        "tone": "gold"
      },
      {
        "t": 1422.283,
        "text": "Less-than rises, More-than falls, crossing = Median",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1431.183,
    "kind": "question",
    "heading": "Quick Check · Compare Two Branches",
    "question": "Compare two branches without overlapping bars. Which chart?",
    "hold": {
      "start": 1446.563,
      "end": 1453.563,
      "dur": 7.0
    },
    "revealAt": 1453.963,
    "answer": "Frequency Polygon · Class Marks",
    "answerTone": "teal",
    "beats": [
      1436.613,
      1443.743,
      1456.643
    ],
    "subBeats": [
      {
        "t": 1439.183,
        "text": "Two branches, no bar overlap",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1460.183,
    "kind": "list",
    "heading": "Case Study · 80 Fixed Deposits",
    "items": [
      {
        "t": 1477.203,
        "text": "<2L: 12  ·  <5L: 27",
        "tone": "neutral"
      },
      {
        "t": 1482.203,
        "text": "<10L: 52  ·  <20L: 72",
        "tone": "teal"
      },
      {
        "t": 1488.203,
        "text": "<40L: 80 deposits (Total)",
        "tone": "gold"
      }
    ],
    "beats": [
      1461.553,
      1470.083,
      1486.108
    ],
    "subBeats": [
      {
        "t": 1468.183,
        "text": "Tirupati branch reviews 80 fixed deposits",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1495.014,
    "kind": "calcSum",
    "heading": "Case Q1 · 10–20L Freq & Density",
    "given": {
      "t": 1495.014,
      "text": "<10L = 52 · <20L = 72 · Width 10L"
    },
    "prompt": {
      "t": 1498.014,
      "text": "Find frequency & density",
      "until": 1524.703
    },
    "hold": {
      "start": 1512.333,
      "end": 1524.333,
      "dur": 12.0
    },
    "steps": [
      {
        "t": 1524.703,
        "text": "Freq = 72 − 52 = 20 deposits",
        "tone": "teal"
      },
      {
        "t": 1526.903,
        "text": "Density = 20 ÷ 10 = 2.0 / lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1524.703,
      "presses": [
        {
          "t": 1525.703,
          "k": "7"
        },
        {
          "t": 1525.983,
          "k": "2"
        },
        {
          "t": 1526.263,
          "k": "−"
        },
        {
          "t": 1526.543,
          "k": "5"
        },
        {
          "t": 1526.823,
          "k": "2"
        },
        {
          "t": 1527.103,
          "k": "="
        },
        {
          "t": 1527.383,
          "k": "÷"
        },
        {
          "t": 1527.663,
          "k": "1"
        },
        {
          "t": 1527.943,
          "k": "0"
        },
        {
          "t": 1528.223,
          "k": "="
        }
      ]
    },
    "beats": [
      1496.838,
      1502.233,
      1508.543,
      1527.213,
      1533.753,
      1543.103
    ],
    "subBeats": [
      {
        "t": 1503.014,
        "text": "Below 10L: 52 · Below 20L: 72",
        "tone": "gold"
      },
      {
        "t": 1511.014,
        "text": "Find 10–20L frequency and frequency density",
        "tone": "teal"
      },
      {
        "t": 1536.223,
        "text": "72 − 52 = 20; density = 20 ÷ 10 = 2",
        "tone": "gold"
      },
      {
        "t": 1544.223,
        "text": "Avoid using 72 directly or dividing by 80",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1549.063,
    "kind": "calcSum",
    "heading": "Case Q2 · Histogram Bar Ratio",
    "given": {
      "t": 1549.063,
      "text": "<5L = 27 · <10L = 52 · 10–20L density = 2"
    },
    "prompt": {
      "t": 1552.063,
      "text": "Which bar is taller & how many times?",
      "until": 1591.803
    },
    "hold": {
      "start": 1565.543,
      "end": 1591.543,
      "dur": 26.0
    },
    "steps": [
      {
        "t": 1591.803,
        "text": "5–10L: (52 − 27) ÷ 5 = 5 / lakh",
        "tone": "teal"
      },
      {
        "t": 1593.125,
        "text": "5 ÷ 2 = 2.5× taller",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1591.803,
      "presses": [
        {
          "t": 1592.803,
          "k": "5"
        },
        {
          "t": 1593.083,
          "k": "2"
        },
        {
          "t": 1593.363,
          "k": "−"
        },
        {
          "t": 1593.643,
          "k": "2"
        },
        {
          "t": 1593.923,
          "k": "7"
        },
        {
          "t": 1594.203,
          "k": "="
        },
        {
          "t": 1594.483,
          "k": "÷"
        },
        {
          "t": 1594.763,
          "k": "5"
        },
        {
          "t": 1595.043,
          "k": "="
        },
        {
          "t": 1599.803,
          "k": "÷"
        },
        {
          "t": 1600.083,
          "k": "2"
        },
        {
          "t": 1600.363,
          "k": "="
        }
      ]
    },
    "beats": [
      1551.823,
      1557.313,
      1562.533,
      1596.093,
      1603.853,
      1610.773
    ],
    "subBeats": [
      {
        "t": 1557.063,
        "text": "Below 5L: 27 · Below 10L: 52",
        "tone": "gold"
      },
      {
        "t": 1565.063,
        "text": "Compare 5–10L vs 10–20L histogram bars",
        "tone": "teal"
      },
      {
        "t": 1608.363,
        "text": "Density 5 ÷ 2 = 2.5 times taller",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1615.003,
    "kind": "calcSum",
    "heading": "Case Q3 · More-Than 10 Lakh",
    "given": {
      "t": 1615.003,
      "text": "Total = 80 · Below 10L = 52"
    },
    "prompt": {
      "t": 1617.003,
      "text": "How many are ₹10 lakh or more?",
      "until": 1635.336
    },
    "hold": {
      "start": 1625.336,
      "end": 1635.336,
      "dur": 10.0
    },
    "steps": [
      {
        "t": 1635.336,
        "text": "80 − 52 = 28 deposits",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 1635.336,
      "presses": [
        {
          "t": 1636.336,
          "k": "8"
        },
        {
          "t": 1636.616,
          "k": "0"
        },
        {
          "t": 1636.896,
          "k": "−"
        },
        {
          "t": 1637.176,
          "k": "5"
        },
        {
          "t": 1637.456,
          "k": "2"
        },
        {
          "t": 1637.736,
          "k": "="
        }
      ]
    },
    "beats": [
      1617.123,
      1620.643,
      1623.669,
      1635.947,
      1639.561,
      1645.563
    ],
    "subBeats": [
      {
        "t": 1623.003,
        "text": "80 total; 52 below ₹10L: find ≥10L",
        "tone": "gold"
      },
      {
        "t": 1645.736,
        "text": "80 − 52 = 28 (or 20 + 8)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1648.723,
    "kind": "question",
    "heading": "Case Q4 · Ogive Crossing",
    "question": "Total 80 (<5L: 27, <10L: 52). Which slab holds crossing & which average?",
    "hold": {
      "start": 1666.273,
      "end": 1676.273,
      "dur": 10.0
    },
    "revealAt": 1676.623,
    "answer": "5–10 Lakh (N/2 = 40) · Median",
    "answerTone": "gold",
    "beats": [
      1651.873,
      1660.663,
      1677.863,
      1684.613,
      1695.323
    ],
    "subBeats": [
      {
        "t": 1656.723,
        "text": "27 below 5L; 52 below 10L (total 80)",
        "tone": "gold"
      },
      {
        "t": 1664.723,
        "text": "Which slab holds the ogive crossing?",
        "tone": "teal"
      },
      {
        "t": 1684.623,
        "text": "Half of 80 is 40: inside 5–10L",
        "tone": "gold"
      },
      {
        "t": 1692.623,
        "text": "Crossing gives Median, not arithmetic mean",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1700.523,
    "kind": "question",
    "heading": "Case Q5 · Table Part",
    "question": "Bottom note stating corporate bulk deposits were excluded. Which table part?",
    "hold": {
      "start": 1713.803,
      "end": 1718.803,
      "dur": 5.0
    },
    "revealAt": 1719.023,
    "answer": "The Footnote",
    "answerTone": "teal",
    "beats": [
      1705.113,
      1711.893,
      1719.323,
      1725.953
    ],
    "subBeats": [
      {
        "t": 1708.523,
        "text": "Note at bottom explaining excluded bulk deposits",
        "tone": "gold"
      },
      {
        "t": 1727.023,
        "text": "Footnote explains exceptions; source states origin",
        "tone": "teal"
      }
    ]
  }
];
