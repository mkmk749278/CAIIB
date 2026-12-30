window.B10_CHAPTERS = window.B10_CHAPTERS || {};
window.B10_CHAPTERS[4] = [
  {
    "t0": 1253.124,
    "kind": "question",
    "heading": "Warm-Up \u00b7 Recovery to LGD",
    "question": "Warm-Up \u00b7 Recovery to LGD \u2014 Listen closely",
    "questionAt": 1253.37,
    "revealAt": 1267.579,
    "answer": "30% (100% \u2212 70%)",
    "answer2": "Next: CreditMetrics \u00b7 KMV \u00b7 Altman Z",
    "answer2At": 1270.144,
    "hold": {
      "start": 1263.384,
      "end": 1267.384,
      "dur": 4.0
    },
    "question2": "If recovery rate is 70%, what is LGD?",
    "question2At": 1258.45
  },
  {
    "t0": 1275.924,
    "kind": "cards",
    "heading": "1 \u00b7 CreditMetrics (JP Morgan, 1997)",
    "cards": [
      {
        "t": 1276.17,
        "label": "Origin",
        "body": "JP Morgan (1997)",
        "body2": "JP Morgan \u00b7 2023 & 2026",
        "body2At": 1284.424,
        "tone": "gold",
        "highlightAt": 1278.864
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
        "t": 1312.8,
        "label": "Portfolio",
        "body": "Forward credit spreads",
        "body2": "Migration correlations",
        "body2At": 1320.5,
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
    "heading": "2 \u00b7 KMV (Merton 1974) & CreditRisk+",
    "cards": [
      {
        "t": 1327.29,
        "label": "KMV Core",
        "body": "Equity = call option (Merton)",
        "tone": "gold",
        "highlightAt": 1330.244
      },
      {
        "t": 1341.964,
        "label": "KMV Output",
        "body": "Distance to Default -> EDF",
        "tone": "teal",
        "body2": "Asset value vs default pt",
        "body2At": 1349.5
      },
      {
        "t": 1355.4,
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
    "kind": "cards",
    "heading": "3 \u00b7 Altman's Z-Score (1968)",
    "cards": [
      {
        "t": 1369.6,
        "label": "Model",
        "body": "MDA \u00b7 Listed mfg",
        "tone": "teal"
      },
      {
        "t": 1379.5,
        "label": "Scope",
        "body": "5 ratios \u00b7 No retail",
        "tone": "gold"
      },
      {
        "t": 1387.5,
        "label": "Accuracy",
        "body": "95% (1y) \u00b7 72% (2y)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1395.06,
    "kind": "trap",
    "heading": "Altman's Z-Score \u00b7 Direction Trap",
    "myth": {
      "t": 1395.4,
      "label": "Reversal Trap",
      "body": "High Z-score = high default risk",
      "strikeAt": 1402.9
    },
    "truth": {
      "t": 1402.9,
      "label": "True Rule",
      "body": "Higher Z-Score = SAFER"
    }
  },
  {
    "t0": 1410.284,
    "kind": "cards",
    "heading": "Altman's Three Zones",
    "cards": [
      {
        "t": 1410.53,
        "label": "> 2.99",
        "body": "Safe Zone",
        "tone": "teal",
        "highlightAt": 1414.704
      },
      {
        "t": 1418.524,
        "label": "1.81 \u2013 2.99",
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
    "heading": "Altman Z-Score \u00b7 Five Weights",
    "items": [
      {
        "t": 1432.36,
        "text": "1.2 X1 (WC / Total Assets)",
        "tone": "teal"
      },
      {
        "t": 1440.5,
        "text": "+ 1.4 X2 (RE / Total Assets)",
        "tone": "teal"
      },
      {
        "t": 1447.345,
        "text": "3.3 X3 (EBIT / Total Assets)  \u2190 Heaviest",
        "tone": "gold"
      },
      {
        "t": 1459.585,
        "text": "0.6 X4 (MVE/TL)   +   1.0 X5 (Sales/TA)",
        "tone": "teal"
      },
      {
        "t": 1468.7,
        "text": "Z' private (book eq) \u00b7 Z'' non-mfg drops X5",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1479.425,
    "kind": "calcSum",
    "heading": "Worked Z-Score \u00b7 Southern Gears Ltd",
    "given": {
      "t": 1479.67,
      "text": "Worked Z-Score \u00b7 Southern Gears Ltd \u2014 Given data",
      "text2": "X1=0.15 \u00b7 X2=0.20 \u00b7 X3=0.10 \u00b7 X4=1.20 \u00b7 X5=1.10",
      "text2At": 1486.95,
      "text3": "X4 = 60/50 = 1.20 \u00b7 X5 = 1.10 (all decimals)",
      "text3At": 1496.9
    },
    "steps": [
      {
        "t": 1508.0,
        "text": "1.2(0.15)=0.18 \u00b7 1.4(0.20)=0.28",
        "text2": "1.2(0.15)=0.18 \u00b7 1.4(0.20)=0.28 \u00b7 3.3(0.10)=0.33",
        "text2At": 1518.5,
        "tone": "teal"
      },
      {
        "t": 1525.0,
        "text": "0.6(1.20)=0.72 \u00b7 1.0(1.10)=1.10",
        "tone": "teal"
      },
      {
        "t": 1535.6,
        "text": "Total Z = 2.61",
        "text2": "Total Z = 2.61   ->   Which zone?",
        "text2At": 1540.205,
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1542.285,
      "end": 1547.285,
      "dur": 5.0
    },
    "prompt": {
      "t": 1496.9,
      "text": "X4 = 60/50 = 1.20 \u00b7 X5 = 1.10 (decimals)",
      "until": 1507.8
    }
  },
  {
    "t0": 1547.53,
    "kind": "cards",
    "heading": "Southern Gears \u00b7 Grey Zone & Slip",
    "cards": [
      {
        "t": 1547.8,
        "label": "Z = 2.61",
        "body": "Grey Zone (1.81\u20132.99)",
        "tone": "gold"
      },
      {
        "t": 1556.8,
        "label": "Calculator Slip",
        "body": "Use 0.15, never 15",
        "body2": "Enter X1\u2013X5 as decimals",
        "body2At": 1565.7,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1570.365,
    "kind": "question",
    "heading": "Model Check 1 \u00b7 Transition Matrix",
    "question": "Model Check 1 \u00b7 Transition Matrix \u2014 Listen closely",
    "questionAt": 1570.62,
    "revealAt": 1584.315,
    "answer": "CreditMetrics",
    "hold": {
      "start": 1580.045,
      "end": 1584.045,
      "dur": 4.0
    },
    "question2": "Which model uses a rating transition matrix?",
    "question2At": 1573.85
  },
  {
    "t0": 1585.645,
    "kind": "question",
    "heading": "Model Check 2 \u00b7 Top Weight",
    "question": "Which ratio carries the heaviest weight in Altman Z?",
    "questionAt": 1585.89,
    "revealAt": 1595.017,
    "answer": "X3 \u00b7 EBIT / Total Assets (3.3)",
    "hold": {
      "start": 1590.195,
      "end": 1594.195,
      "dur": 4.0
    }
  },
  {
    "t0": 1598.915,
    "kind": "question",
    "heading": "Model Check 3 \u00b7 Z = 1.60",
    "question": "A company has Z-Score = 1.60. Which zone?",
    "questionAt": 1599.16,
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
        "t": 1613.93,
        "label": "CreditMetrics",
        "body": "Transition matrix",
        "tone": "teal",
        "highlightAt": 1615.625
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
        "body": ">2.99 Safe \u00b7 <1.81 Distress",
        "tone": "coral"
      }
    ]
  }
];
