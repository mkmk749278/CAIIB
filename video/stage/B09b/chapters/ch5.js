window.B09B_CHAPTERS = window.B09B_CHAPTERS || {};
window.B09B_CHAPTERS[5] = [
  {
    "t0": 1335.98,
    "kind": "question",
    "heading": "Checking VaR's Truth",
    "question": "How check yesterday's VaR vs today's loss?",
    "revealAt": 1356.56,
    "answer": "Back-Testing (1-Day VaR)",
    "hold": {
      "start": 1343.348,
      "end": 1346.348,
      "dur": 3.0
    },
    "foots": [
      {
        "t": 1346.7,
        "text": "Compare VaR vs real loss",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1367.9,
    "kind": "cards",
    "heading": "Back-Testing Rules",
    "cards": [
      {
        "t": 1367.9,
        "label": "Exception",
        "big": "Loss > VaR",
        "sub": "Always 1-day VaR",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1382.74,
        "label": "Two P&Ls",
        "big": "Clean & Dirty",
        "sub": "Higher count governs",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1373.6,
        "text": "Always 1-day VaR",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1393.5,
    "kind": "equation",
    "heading": "Back-Testing Window",
    "eq": "250 Trading Days · 2.5 Avg",
    "sub": "Reviewed quarterly · Higher count",
    "tone": "gold",
    "foots": [
      {
        "t": 1401.0,
        "text": "Higher exception count governs",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1403.8,
    "kind": "cards",
    "heading": "Window & Frequency",
    "cards": [
      {
        "t": 1403.8,
        "label": "Window",
        "big": "250 Days",
        "sub": "Quarterly review",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1408.0,
        "label": "Expected",
        "big": "2.5 / yr",
        "sub": "At 99% VaR",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1416.36,
    "kind": "cards",
    "heading": "Basel Traffic-Light Zones",
    "cards": [
      {
        "t": 1416.36,
        "label": "Green (0–4)",
        "big": "+0.00",
        "sub": "Multiplier = 3",
        "tone": "teal"
      },
      {
        "t": 1427.66,
        "label": "Yellow (5–9)",
        "big": "+0.40 to +0.85",
        "sub": "5:+0.4 · 9:+0.85",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1421.5,
        "text": "Green: 0–4 → plus 0",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1437.5,
    "kind": "equation",
    "heading": "Yellow Zone Add-On Table",
    "eq": "5:+.40 · 6:+.50 · 7:+.65 · 8:+.75 · 9:+.85",
    "sub": "Added to base multiplier 3",
    "tone": "gold"
  },
  {
    "t0": 1448.16,
    "kind": "cards",
    "heading": "Red Zone (10+ Exceptions)",
    "cards": [
      {
        "t": 1448.16,
        "label": "Red (10+)",
        "big": "+1.00",
        "sub": "Multiplier = 4",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1453.0,
        "label": "Action",
        "big": "Full Review",
        "sub": "Model rejected",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1459.43,
    "kind": "list",
    "heading": "4 Causes of Exceptions",
    "cols": 2,
    "items": [
      {
        "t": 1459.43,
        "text": "1. Basic integrity broken",
        "tone": "coral"
      },
      {
        "t": 1465.0,
        "text": "2. Poor model precision",
        "tone": "gold"
      },
      {
        "t": 1467.5,
        "text": "3. Bad luck / regime shift",
        "tone": "teal"
      },
      {
        "t": 1470.0,
        "text": "4. Intraday trading losses",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1472.81,
    "kind": "cards",
    "heading": "FRTB · Expected Shortfall",
    "cards": [
      {
        "t": 1472.81,
        "label": "Old Basel",
        "big": "99% VaR",
        "sub": "Ignores tail depth",
        "tone": "coral"
      },
      {
        "t": 1482.0,
        "label": "FRTB New",
        "big": "97.5% ES",
        "sub": "Averages tail losses",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1489.0,
        "text": "Normal curve: ~same capital as 99% VaR",
        "tone": "teal"
      },
      {
        "t": 1490.7,
        "text": "Normal: ~same as 99% VaR",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1497.73,
    "kind": "cards",
    "heading": "Why Stress Testing?",
    "cards": [
      {
        "t": 1497.73,
        "label": "In a Crash",
        "big": "ρ → +1",
        "sub": "Green VaR can still fail",
        "tone": "coral"
      },
      {
        "t": 1509.29,
        "label": "Stress Test",
        "big": "Forward-Looking",
        "sub": "Severe plausible events",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1504.6,
        "text": "Stress test alongside VaR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1520.35,
    "kind": "list",
    "heading": "3 Stress Testing Techniques",
    "items": [
      {
        "t": 1520.35,
        "text": "1. Sensitivity — shock 1 factor at a time",
        "tone": "gold"
      },
      {
        "t": 1526.0,
        "text": "2. Scenario — shock several factors together",
        "tone": "teal"
      },
      {
        "t": 1532.0,
        "text": "3. Reverse — start at failure, work back",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1540.27,
    "kind": "cards",
    "heading": "Two RBI Frequencies (2025)",
    "cards": [
      {
        "t": 1540.27,
        "label": "Guidance Note",
        "big": "Quarterly",
        "sub": "Preferably",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1549.5,
        "label": "ICAAP (Annex IV)",
        "big": "Half-Yearly",
        "sub": "Annual framework review",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1561.31,
    "kind": "equation",
    "heading": "Effective Stress Testing",
    "eq": "Today's Book · Illiquidity · Credit",
    "sub": "Backed by board debate",
    "tone": "teal"
  },
  {
    "t0": 1574.45,
    "kind": "cards",
    "heading": "Main Stress-Test Limits",
    "cards": [
      {
        "t": 1574.45,
        "label": "Limit 1",
        "big": "No Probability",
        "sub": "Except EVT",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1582.5,
        "label": "Limit 2",
        "big": "Heavy IT",
        "sub": "Data & model effort",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1592.73,
    "kind": "question",
    "heading": "Check 1 · 7 Exceptions",
    "question": "7 exceptions in 250 days. Zone & plus factor?",
    "revealAt": 1608.49,
    "answer": "Yellow Zone · +0.65",
    "hold": {
      "start": 1604.298,
      "end": 1608.298,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 1596.1,
        "text": "7 exceptions = which zone?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1612.22,
    "kind": "question",
    "heading": "Check 2 · Why Stress Test?",
    "question": "Why run stress tests alongside VaR?",
    "revealAt": 1620.29,
    "answer": "VaR misses extreme tails & ρ spikes",
    "hold": {
      "start": 1615.998,
      "end": 1619.998,
      "dur": 4.0
    }
  },
  {
    "t0": 1627.81,
    "kind": "cards",
    "heading": "Testing Recap",
    "cards": [
      {
        "t": 1627.81,
        "label": "Back-Testing",
        "big": "1-Day · 250d",
        "sub": "G 0–4 · Y 5–9 · R 10+",
        "tone": "teal"
      },
      {
        "t": 1636.0,
        "label": "Stress Test",
        "big": "Extreme Tails",
        "sub": "No probabilities",
        "tone": "gold"
      }
    ]
  }
];
