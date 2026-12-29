window.B10_CHAPTERS = window.B10_CHAPTERS || {};
window.B10_CHAPTERS[4] = [
  {
    "t0": 1253.124,
    "kind": "question",
    "heading": "Warm-Up · Recovery to LGD",
    "question": "If recovery rate is 70%, what is LGD?",
    "questionAt": 1261.024,
    "revealAt": 1267.579,
    "answer": "30% (100% − 70%)",
    "answer2": "Next: CreditMetrics · KMV · Altman Z",
    "answer2At": 1270.144,
    "hold": {
      "start": 1263.384,
      "end": 1267.384,
      "dur": 4.0
    }
  },
  {
    "t0": 1275.924,
    "kind": "cards",
    "heading": "1 · CreditMetrics (JP Morgan, 1997)",
    "cards": [
      {
        "t": 1278.864,
        "label": "Origin",
        "body": "JP Morgan (1997)",
        "body2": "JP Morgan · 2023 & 2026",
        "body2At": 1284.424,
        "tone": "gold"
      },
      {
        "t": 1301.784,
        "label": "Engine",
        "body": "Tracks downgrades (MTM)",
        "body2": "1-yr transition matrix",
        "body2At": 1304.424,
        "tone": "teal"
      },
      {
        "t": 1323.144,
        "label": "Portfolio",
        "body": "Spreads + correlations",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1295.344,
      "text": "Trap: call option = KMV",
      "tone": "coral"
    }
  },
  {
    "t0": 1327.044,
    "kind": "cards",
    "heading": "2 · KMV (Merton 1974) & CreditRisk+",
    "cards": [
      {
        "t": 1330.244,
        "label": "KMV Core",
        "body": "Equity = call option (Merton)",
        "tone": "gold"
      },
      {
        "t": 1341.964,
        "label": "KMV Output",
        "body": "Distance to Default -> EDF",
        "tone": "teal"
      },
      {
        "t": 1360.024,
        "label": "CreditRisk+",
        "body": "Credit Suisse (1997)",
        "body2": "Default only (actuarial)",
        "body2At": 1363.524,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 1367.004,
      "text": "CreditRisk+ ignores downgrades",
      "tone": "coral"
    }
  },
  {
    "t0": 1369.304,
    "kind": "trap",
    "heading": "3 · Altman's Z-Score (1968) · Direction Trap",
    "myth": {
      "t": 1399.644,
      "label": "Reversal Trap",
      "body": "High Z-score = high default risk",
      "strikeAt": 1402.904
    },
    "truth": {
      "t": 1374.064,
      "label": "True Rule",
      "body": "Altman's Z-Score (1968)",
      "body2": "Higher Z-Score = SAFER",
      "body2At": 1407.124
    },
    "foot": {
      "t": 1379.744,
      "text": "5 ratios · Companies only (never retail)",
      "text2": "Accuracy: 95% (1-yr) · 72% (2-yr)",
      "text2At": 1389.224,
      "tone": "teal"
    }
  },
  {
    "t0": 1410.284,
    "kind": "cards",
    "heading": "Altman's Three Zones",
    "cards": [
      {
        "t": 1414.704,
        "label": "> 2.99",
        "body": "Safe Zone",
        "tone": "teal"
      },
      {
        "t": 1418.524,
        "label": "1.81 – 2.99",
        "body": "Grey Zone",
        "tone": "gold"
      },
      {
        "t": 1421.564,
        "label": "< 1.81",
        "body": "Distress Zone",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 1431.444,
      "text": "Higher Z-Score always means safer",
      "tone": "gold"
    }
  },
  {
    "t0": 1432.105,
    "kind": "list",
    "heading": "Altman Z-Score · Five Weights",
    "items": [
      {
        "t": 1438.125,
        "text": "1.2 X1 (WC/TA)   +   1.4 X2 (RE/TA)",
        "tone": "teal"
      },
      {
        "t": 1447.345,
        "text": "3.3 X3 (EBIT / Total Assets)  ← Heaviest",
        "tone": "gold"
      },
      {
        "t": 1459.585,
        "text": "0.6 X4 (MVE/TL)   +   1.0 X5 (Sales/TA)",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 1470.485,
      "text": "Z' private (book eq) · Z'' non-mfg drops X5",
      "tone": "coral"
    }
  },
  {
    "t0": 1479.425,
    "kind": "calcSum",
    "heading": "Worked Z-Score · Southern Gears Ltd",
    "given": {
      "t": 1491.08,
      "text": "X1=0.15 · X2=0.20 · X3=0.10 · X4=1.20 · X5=1.10",
      "text2": "X4 = 60/50 = 1.20 · X5 = 1.10 (all decimals)",
      "text2At": 1498.865
    },
    "steps": [
      {
        "t": 1514.657,
        "text": "1.2(0.15)=0.18 · 1.4(0.20)=0.28 · 3.3(0.10)=0.33",
        "tone": "teal"
      },
      {
        "t": 1529.275,
        "text": "0.6(1.20)=0.72 · 1.0(1.10)=1.10",
        "tone": "teal"
      },
      {
        "t": 1538.681,
        "text": "Total Z = 2.61",
        "text2": "Total Z = 2.61   ->   Which zone?",
        "text2At": 1540.205,
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1547.825,
      "text": "Grey Zone (1.81 – 2.99) · Monitor closely",
      "text2": "Slip: entering 15 instead of 0.15",
      "text2At": 1557.985,
      "text3": "Always enter X1–X5 as decimals",
      "text3At": 1568.825,
      "tone": "coral"
    },
    "hold": {
      "start": 1542.285,
      "end": 1547.285,
      "dur": 5.0
    }
  },
  {
    "t0": 1570.365,
    "kind": "question",
    "heading": "Model Check 1 · Transition Matrix",
    "question": "Which model uses a rating transition matrix?",
    "questionAt": 1575.545,
    "revealAt": 1584.315,
    "answer": "CreditMetrics",
    "hold": {
      "start": 1580.045,
      "end": 1584.045,
      "dur": 4.0
    }
  },
  {
    "t0": 1585.645,
    "kind": "question",
    "heading": "Model Check 2 · Top Weight",
    "question": "Which ratio carries the heaviest weight in Altman Z?",
    "questionAt": 1587.805,
    "revealAt": 1595.017,
    "answer": "X3 · EBIT / Total Assets (3.3)",
    "hold": {
      "start": 1590.195,
      "end": 1594.195,
      "dur": 4.0
    }
  },
  {
    "t0": 1598.915,
    "kind": "question",
    "heading": "Model Check 3 · Z = 1.60",
    "question": "A company has Z-Score = 1.60. Which zone?",
    "questionAt": 1601.945,
    "revealAt": 1608.745,
    "answer": "Distress Zone (< 1.81)",
    "hold": {
      "start": 1604.405,
      "end": 1608.405,
      "dur": 4.0
    }
  },
  {
    "t0": 1613.683,
    "kind": "cards",
    "heading": "Three Credit Models Recap",
    "cards": [
      {
        "t": 1615.625,
        "label": "CreditMetrics",
        "body": "Transition matrix",
        "tone": "teal"
      },
      {
        "t": 1620.005,
        "label": "KMV",
        "body": "Call option -> DD",
        "tone": "gold"
      },
      {
        "t": 1625.005,
        "label": "Altman Z",
        "body": ">2.99 Safe · <1.81 Distress",
        "tone": "coral"
      }
    ]
  }
];
