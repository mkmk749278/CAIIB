window.ABM_A21_CHAPTERS = window.ABM_A21_CHAPTERS || {};
window.ABM_A21_CHAPTERS[3] = [
  {
    "kind": "cards",
    "heading": "MSE vs MAPE",
    "cards": [
      {
        "t": 1077.79,
        "label": "",
        "big": "MSE",
        "tone": "coral",
        "sub": "Mean Squared Error = avg(e²)",
        "sub2": "Punishes big misses; software picks lowest",
        "sub2At": 1087.07
      },
      {
        "t": 1098.61,
        "label": "",
        "big": "MAPE",
        "tone": "teal",
        "sub": "avg(|e| / D × 100%)",
        "sub2": "Scale-free; breaks if actual D = 0",
        "sub2At": 1114.49
      }
    ],
    "foot": {
      "t": 1125.43,
      "text": "Absolute → MAD; Squared → MSE; / Actual → MAPE",
      "tone": "gold"
    },
    "t0": 1077.79,
    "t1": 1138.99
  },
  {
    "kind": "table",
    "heading": "Lucknow Errors, Month by Month",
    "t0": 1138.99,
    "t1": 1160.5,
    "head": [
      "Month",
      "1",
      "2",
      "3"
    ],
    "rows": [
      {
        "t": 1139.2,
        "tone": "teal",
        "cells": [
          "Actual D",
          [
            1140.0,
            "110"
          ],
          [
            1146.9,
            "104"
          ],
          [
            1153.7,
            "116"
          ]
        ]
      },
      {
        "t": 1139.3,
        "tone": "teal",
        "cells": [
          "Forecast F",
          [
            1142.0,
            "100"
          ],
          [
            1148.8,
            "103"
          ],
          [
            1155.9,
            "103.30"
          ]
        ]
      },
      {
        "t": 1142.9,
        "tone": "gold",
        "cells": [
          "Error e",
          [
            1144.3,
            "+10"
          ],
          [
            1151.0,
            "+1"
          ],
          [
            1158.3,
            "+12.70"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "MAD: Average Size of the Miss",
    "given": {
      "t": 1160.5,
      "text": "Errors: M1 +10, M2 +1, M3 +12.70"
    },
    "steps": [
      {
        "t": 1160.79,
        "text": "MAD: (10 + 1 + 12.70) / 3 = 23.70 / 3",
        "tone": "teal"
      },
      {
        "t": 1169.11,
        "text": "MAD = 7.90 logins",
        "tone": "gold"
      }
    ],
    "t0": 1160.5,
    "t1": 1176.5
  },
  {
    "kind": "calcSum",
    "heading": "MSE: Square Each Miss First",
    "given": {
      "t": 1176.5,
      "text": "Errors: +10, +1, +12.70"
    },
    "steps": [
      {
        "t": 1180.0,
        "text": "10² = 100 and 1² = 1",
        "tone": "teal"
      },
      {
        "t": 1187.0,
        "text": "12.7 × 12.7 = 161.29",
        "tone": "teal"
      },
      {
        "t": 1194.0,
        "text": "100 + 1 + 161.29 = 262.29",
        "tone": "teal"
      },
      {
        "t": 1198.5,
        "text": "MSE: 262.29 / 3 = 87.43",
        "tone": "gold"
      }
    ],
    "t0": 1176.5,
    "t1": 1200.99
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow Errors: MAPE",
    "given": {
      "t": 1200.99,
      "text": "Divide each |e| by its actual D, × 100"
    },
    "steps": [
      {
        "t": 1206.53,
        "text": "M1: 10 / 110 × 100 = 9.09%",
        "tone": "teal"
      },
      {
        "t": 1212.85,
        "text": "M2: 1 / 104 × 100 = 0.96%",
        "tone": "teal"
      },
      {
        "t": 1219.45,
        "text": "M3: 12.70 / 116 × 100 = 10.95%",
        "tone": "teal"
      },
      {
        "t": 1236.0,
        "text": "Sum: 9.09 + 0.96 + 10.95 = 21.00%",
        "tone": "teal"
      },
      {
        "t": 1243.0,
        "text": "MAPE: 21.00 / 3 = 7.00%",
        "tone": "gold"
      }
    ],
    "t0": 1200.99,
    "t1": 1250.87
  },
  {
    "kind": "question",
    "heading": "Your Turn: MAD, MSE, and MAPE",
    "question": "3-month deposit table (₹crore)",
    "question2": "Actual D: 50, 80, 100 | Forecast F: 45, 88, 95",
    "question2At": 1254.63,
    "question3": "Compute MAD, MSE, and MAPE",
    "question3At": 1265.85,
    "question4": "Pause if you want extra time",
    "question4At": 1269.59,
    "hold": {
      "start": 1271.837,
      "end": 1286.84,
      "dur": 15.0
    },
    "revealAt": 1287.09,
    "answer": "Errors: +5, -8, +5",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1298.41,
        "text": "MAD: (5 + 8 + 5) / 3 = 6.00 crore"
      },
      {
        "t": 1311.97,
        "text": "MSE: (25 + 64 + 25) / 3 = 114 / 3 = 38.00"
      },
      {
        "t": 1328.5,
        "text": "5/50 = 10%; 8/80 = 10%; 5/100 = 5%"
      },
      {
        "t": 1341.0,
        "text": "MAPE: 25% / 3 = 8.33%"
      }
    ],
    "t0": 1250.87,
    "t1": 1345.11
  },
  {
    "kind": "cards",
    "heading": "Ranchi Regional Hub: 5 Exam Checks",
    "cards": [
      {
        "t": 1345.11,
        "label": "",
        "big": "Sone Bank",
        "tone": "gold",
        "sub": "Step east to Ranchi regional hub",
        "sub2": "Manoj, Pallavi & Vikas review ATM cash",
        "sub2At": 1351.55
      },
      {
        "t": 1360.41,
        "label": "",
        "big": "5 Checks",
        "tone": "teal",
        "sub": "Five exam-style questions, one by one"
      }
    ],
    "t0": 1345.11,
    "t1": 1364.73
  },
  {
    "kind": "question",
    "heading": "Ranchi Q1: Normalise Q3 Seasonal Index",
    "question": "Question 1: ATM cash outflow",
    "question2": "Raw SIs: Q1 80, Q2 96, Q3 120, Q4 96",
    "question2At": 1366.89,
    "question3": "Raw sum = 392",
    "question3At": 1379.29,
    "question4": "Normalise the Q3 seasonal index of 120",
    "question4At": 1380.97,
    "hold": {
      "start": 1386.165,
      "end": 1401.16,
      "dur": 15.0
    },
    "revealAt": 1401.16,
    "answer": "Factor = 400 / 392 = 1.0204",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1412.07,
        "text": "Normalised Q3 SI = 120 × 1.0204 = 122.45"
      },
      {
        "t": 1421.25,
        "text": "Trap: never leave 120 unscaled when sum != 400"
      }
    ],
    "t0": 1364.73,
    "t1": 1434.71
  },
  {
    "kind": "question",
    "heading": "Ranchi Q2: Deseasonalise ATM Outflow",
    "question": "Question 2: Strip the season out",
    "question2": "Actual Q3 outflow = ₹245 lakh; Q3 SI = 122.45",
    "question2At": 1435.71,
    "question3": "Find the deseasonalised cash outflow",
    "question3At": 1446.95,
    "hold": {
      "start": 1451.214,
      "end": 1463.21,
      "dur": 12.0
    },
    "revealAt": 1463.45,
    "answer": "Divide by the index, then × 100",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1473.0,
        "text": "245 / 122.45 × 100 = ₹200.08 lakh"
      },
      {
        "t": 1481.41,
        "text": "Trap: multiplying gives ₹300 lakh"
      }
    ],
    "t0": 1434.71,
    "t1": 1495.29
  },
  {
    "kind": "question",
    "heading": "Ranchi Q3: Transport Strike Drop",
    "question": "Question 3: One-off shock in Q3",
    "question2": "3-day transport strike cut ATM cash by ₹30 lakh",
    "question2At": 1496.43,
    "question3": "Should Pallavi build it into next year's Q3 quota?",
    "question3At": 1504.21,
    "hold": {
      "start": 1513.324,
      "end": 1520.32,
      "dur": 7.0
    },
    "revealAt": 1520.59,
    "answer": "No: strike is irregular (random shock)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1531.61,
        "text": "Never put one-off shocks in seasonal quotas"
      }
    ],
    "t0": 1495.29,
    "t1": 1544.43
  },
  {
    "kind": "question",
    "heading": "Ranchi Q4: Smoothing Weekly Footfall",
    "question": "Question 4: Single exponential smoothing",
    "question2": "Noisy weekly footfall; Vikas wants a smooth line",
    "question2At": 1546.35,
    "question3": "He sets alpha = 0.85",
    "question3At": 1551.71,
    "question4": "Is Vikas right or wrong? What should he pick?",
    "question4At": 1561.37,
    "hold": {
      "start": 1565.234,
      "end": 1574.23,
      "dur": 9.0
    },
    "revealAt": 1574.61,
    "answer": "Vikas is wrong",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1576.37,
        "text": "0.85 chases noise; pick small alpha (0.15)"
      },
      {
        "t": 1592.03,
        "text": "Smaller alpha = smoother line"
      }
    ],
    "t0": 1544.43,
    "t1": 1602.61
  },
  {
    "kind": "question",
    "heading": "Ranchi Q5: Equal MAD, Different MSE",
    "question": "Question 5: Compare 2-month deposit models",
    "question2": "Model A errors: +4, -4 crore (MAD = 4)",
    "question2At": 1609.67,
    "question3": "Model B errors: +1, -7 crore (MAD = 4)",
    "question3At": 1614.43,
    "question4": "Compute both MSEs: which model wins?",
    "question4At": 1625.13,
    "hold": {
      "start": 1629.744,
      "end": 1649.74,
      "dur": 20.0
    },
    "revealAt": 1650.07,
    "answer": "Model A MSE: (16 + 16) / 2 = 16",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1660.75,
        "text": "Model B MSE: (1 + 49) / 2 = 25"
      },
      {
        "t": 1670.99,
        "text": "Model A wins clearly (16 vs 25)"
      },
      {
        "t": 1676.93,
        "text": "Squaring punishes the big miss of 7"
      }
    ],
    "t0": 1602.61,
    "t1": 1694.23
  },
  {
    "kind": "cards",
    "heading": "ARMA: Two Familiar Halves",
    "cards": [
      {
        "t": 1694.23,
        "label": "",
        "big": "AR (Lags)",
        "tone": "teal",
        "sub": "2026 exam favourite: ARMA",
        "sub2": "Autoregressive: uses past values",
        "sub2At": 1709.77,
        "sub3": "Past figures = lags (lag 1, lag 2)",
        "sub3At": 1715.25
      },
      {
        "t": 1722.05,
        "label": "",
        "big": "MA (Residuals)",
        "tone": "gold",
        "sub": "Moving average of past errors",
        "sub2": "Last miss corrects this month",
        "sub2At": 1729.79,
        "sub3": "Past mistakes = residuals",
        "sub3At": 1733.35
      }
    ],
    "t0": 1694.23,
    "t1": 1736.19
  },
  {
    "kind": "question",
    "heading": "Your Turn: ARMA Forecast",
    "question": "Use ARMA once",
    "question2": "Forecast = 20 + 0.7(last value) + 0.4(last error)",
    "question2At": 1737.71,
    "question3": "Last month = ₹100 crore; error = +₹5 crore",
    "question3At": 1746.93,
    "question4": "What is this month's forecast?",
    "question4At": 1752.49,
    "hold": {
      "start": 1754.264,
      "end": 1766.26,
      "dur": 12.0
    },
    "revealAt": 1766.45,
    "answer": "20 + 70 + 2",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1768.74,
        "text": "₹92 crore"
      }
    ],
    "t0": 1736.19,
    "t1": 1770.87
  }
];
