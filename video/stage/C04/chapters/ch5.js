window.C04_CHAPTERS = window.C04_CHAPTERS || {};
window.C04_CHAPTERS[5] = [
  {
    "t0": 1091.187,
    "kind": "question",
    "heading": "Bridge Check · Today's Penal Rate",
    "question": "Today's Bank Rate & Day 1 penal rate?",
    "options": [
      {
        "t": 1091.187,
        "text": "6.25% & 9.25%",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1095.747,
        "text": "5.75% & 8.75%",
        "correct": false
      }
    ],
    "revealAt": 1100.867,
    "answer": "6.25% Bank Rate → 9.25% Day 1",
    "answer2": "Now: 5-part Deccan Bank exam case",
    "answer2At": 1108.287,
    "answerTone": "gold",
    "hold": {
      "start": 1096.647,
      "end": 1100.647,
      "dur": 4.0
    }
  },
  {
    "t0": 1110.307,
    "kind": "list",
    "heading": "Case 1 · Parts 1 & 2 (NDTL & CRR)",
    "items": [
      {
        "t": 1110.307,
        "label": "Gross Pool",
        "val": "12k + 28k + 2k = ₹42,000 cr",
        "tone": "teal"
      },
      {
        "t": 1122.747,
        "label": "Excluded",
        "val": "Capital · NABARD · Tax · DICGC · IB = 0",
        "tone": "rose"
      },
      {
        "t": 1134.307,
        "label": "Infra Bonds",
        "val": "₹2,500 cr bonds vs ₹2,000 cr loans",
        "tone": "teal"
      },
      {
        "t": 1143.527,
        "label": "Adjusted NDTL",
        "val": "42,000 − 2,000 = ₹40,000 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1148.467,
    "kind": "cards",
    "heading": "Case 1 · Part 2 (CRR & Floor)",
    "cards": [
      {
        "t": 1148.467,
        "label": "Required CRR",
        "big": "₹1,200 cr",
        "sub": "3% of ₹40,000 cr",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1154.387,
        "label": "90% Daily Floor",
        "big": "₹1,080 cr",
        "sub": "Branch cash excluded",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1159.927,
    "kind": "question",
    "heading": "Case 1 · Part 3 (SLR = ₹7,200 cr)",
    "question": "Which items do you drop?",
    "question2": "Drop which? Eligible SLR total?",
    "question2At": 1183.427,
    "options": [],
    "revealAt": 1191.867,
    "answer": "Drop ₹400 cr Encumbered + ₹300 cr DFI Bonds",
    "answer2": "Eligible SLR = ₹7,400 cr (+₹200 cr surplus)",
    "answer2At": 1198.167,
    "answerTone": "teal",
    "hold": {
      "start": 1186.617,
      "end": 1191.617,
      "dur": 5.0
    },
    "facts": [
      {
        "t": 1164.9,
        "text": "Branch cash 150 · Excess CRR 30 · SDF 120"
      },
      {
        "t": 1173.6,
        "text": "Gold 200 · Unencumbered G-Secs 6,900"
      },
      {
        "t": 1178.5,
        "text": "Encumbered 400 · DFI bonds 300 (₹ crore)"
      }
    ],
    "factsY": 330
  },
  {
    "t0": 1204.827,
    "kind": "calcSum",
    "heading": "Case 1 · Part 4 (SLR Opportunity Cost)",
    "given": {
      "t": 1204.827,
      "text": "Cost of SLR non-deployment",
      "text2": "₹200 cr surplus: 6.80% vs 9.80% loans",
      "text2At": 1209.567
    },
    "steps": [
      {
        "t": 1221.467,
        "text": "Spread = 9.80% − 6.80% = 3.00%",
        "tone": "teal"
      },
      {
        "t": 1222.847,
        "text": "3% × ₹200 cr = ₹6 crore / year",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1221.467,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1221.517,
          "k": "9"
        },
        {
          "t": 1221.947,
          "k": "."
        },
        {
          "t": 1222.427,
          "k": "8"
        },
        {
          "t": 1222.507,
          "k": "-"
        },
        {
          "t": 1222.847,
          "k": "6"
        },
        {
          "t": 1223.547,
          "k": "."
        },
        {
          "t": 1224.247,
          "k": "8"
        },
        {
          "t": 1224.947,
          "k": "="
        },
        {
          "t": 1225.027,
          "k": "×"
        },
        {
          "t": 1225.587,
          "k": "2"
        },
        {
          "t": 1225.774,
          "k": "0"
        },
        {
          "t": 1225.96,
          "k": "0"
        },
        {
          "t": 1226.147,
          "k": "÷"
        },
        {
          "t": 1226.334,
          "k": "1"
        },
        {
          "t": 1226.521,
          "k": "0"
        },
        {
          "t": 1226.707,
          "k": "0"
        },
        {
          "t": 1226.894,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1216.207,
      "end": 1221.207,
      "dur": 5.0,
      "label": "Annual opportunity cost?"
    }
  },
  {
    "t0": 1230.587,
    "kind": "calcSum",
    "heading": "Case 1 · Part 5 (Day 5 Shortfall)",
    "given": {
      "t": 1230.587,
      "text": "1st short day · ₹1,050 vs ₹1,080 cr"
    },
    "steps": [
      {
        "t": 1238.907,
        "text": "Shortfall ₹30 cr → penal interest?",
        "tone": "rose"
      },
      {
        "t": 1246.527,
        "text": "30,00,00,000 × 0.0925 ÷ 365",
        "tone": "teal"
      },
      {
        "t": 1252.351,
        "text": "Penalty = ₹76,027.40",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1246.527,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1246.577,
          "k": "3"
        },
        {
          "t": 1246.687,
          "k": "0"
        },
        {
          "t": 1246.847,
          "k": "0"
        },
        {
          "t": 1247.007,
          "k": "0"
        },
        {
          "t": 1247.167,
          "k": "0"
        },
        {
          "t": 1247.327,
          "k": "0"
        },
        {
          "t": 1247.487,
          "k": "0"
        },
        {
          "t": 1247.647,
          "k": "0"
        },
        {
          "t": 1247.807,
          "k": "0"
        },
        {
          "t": 1247.887,
          "k": "×"
        },
        {
          "t": 1248.207,
          "k": "0"
        },
        {
          "t": 1248.551,
          "k": "."
        },
        {
          "t": 1248.895,
          "k": "0"
        },
        {
          "t": 1249.239,
          "k": "9"
        },
        {
          "t": 1249.583,
          "k": "2"
        },
        {
          "t": 1249.927,
          "k": "5"
        },
        {
          "t": 1250.007,
          "k": "÷"
        },
        {
          "t": 1251.047,
          "k": "3"
        },
        {
          "t": 1251.455,
          "k": "6"
        },
        {
          "t": 1251.863,
          "k": "5"
        },
        {
          "t": 1252.271,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1241.207,
      "end": 1246.207,
      "dur": 5.0,
      "label": "Day 5 penal interest?"
    }
  },
  {
    "t0": 1258.287,
    "kind": "cards",
    "heading": "Case 2 · Dec 2026 Exam Pattern",
    "cards": [
      {
        "t": 1258.287,
        "label": "Target Fortnight",
        "big": "1–15 Jan '27",
        "sub": "Dec 2026 style case",
        "sub2": "Deccan Bank reserves",
        "sub2At": 1261.867,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1268.423,
        "label": "3 Ledgers",
        "big": "Nov · Dec",
        "sub": "30 Nov · 15 Dec · 31 Dec",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1275.707,
    "kind": "question",
    "heading": "Case 2 · Step 1 (1–15 Jan 2027)",
    "question": "Which ledger supplies the NDTL?",
    "options": [
      {
        "t": 1275.707,
        "text": "30 Nov 2026",
        "correct": false
      },
      {
        "t": 1276.007,
        "text": "15 Dec 2026",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1276.307,
        "text": "31 Dec 2026",
        "correct": false
      }
    ],
    "revealAt": 1284.481,
    "answer": "15 Dec 2026 · 2nd Preceding",
    "answerTone": "gold",
    "hold": {
      "start": 1280.481,
      "end": 1284.481,
      "dur": 4.0
    }
  },
  {
    "t0": 1290.007,
    "kind": "calcSum",
    "heading": "Case 2 · Step 2 (Adjusted NDTL)",
    "given": {
      "t": 1290.007,
      "text": "Gross ₹63,000 cr · Cap 3.5k · SIDBI 1.5k",
      "text2": "Infra 4k vs Loans 3k · Excess IB 500 cr",
      "text2At": 1309.587
    },
    "steps": [
      {
        "t": 1295.987,
        "text": "Cap 3.5k · SIDBI 1.5k · Infra 4k vs Loans 3k",
        "text2": "Write it down: Adjusted NDTL?",
        "text2At": 1314.187,
        "tone": "neutral"
      },
      {
        "t": 1328.702,
        "text": "63,000 − 3,500 − 1,500 − 3,000",
        "tone": "teal"
      },
      {
        "t": 1335.468,
        "text": "Adjusted NDTL = ₹55,000 crore",
        "text2": "Excess IB = 0 · Infra uses lower ₹3,000 cr",
        "text2At": 1338.227,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1328.702,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1328.752,
          "k": "6"
        },
        {
          "t": 1329.188,
          "k": "3"
        },
        {
          "t": 1329.675,
          "k": "0"
        },
        {
          "t": 1330.161,
          "k": "0"
        },
        {
          "t": 1330.647,
          "k": "0"
        },
        {
          "t": 1330.727,
          "k": "-"
        },
        {
          "t": 1330.887,
          "k": "3"
        },
        {
          "t": 1331.28,
          "k": "5"
        },
        {
          "t": 1331.674,
          "k": "0"
        },
        {
          "t": 1332.067,
          "k": "0"
        },
        {
          "t": 1332.147,
          "k": "-"
        },
        {
          "t": 1332.727,
          "k": "1"
        },
        {
          "t": 1333.054,
          "k": "5"
        },
        {
          "t": 1333.38,
          "k": "0"
        },
        {
          "t": 1333.707,
          "k": "0"
        },
        {
          "t": 1333.787,
          "k": "-"
        },
        {
          "t": 1334.507,
          "k": "3"
        },
        {
          "t": 1334.727,
          "k": "0"
        },
        {
          "t": 1334.948,
          "k": "0"
        },
        {
          "t": 1335.168,
          "k": "0"
        },
        {
          "t": 1335.388,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1318.467,
      "end": 1328.467,
      "dur": 10.0,
      "label": "Adjusted NDTL?"
    },
    "facts": [
      {
        "t": 1314.187,
        "text": "Liabilities to others: ₹63,000 cr"
      },
      {
        "t": 1314.187,
        "text": "Capital & reserves 3,500 · SIDBI 1,500"
      }
    ],
    "factsY": 410
  },
  {
    "t0": 1346.807,
    "kind": "calcSum",
    "heading": "Case 2 · Step 3 (CRR, Floor & SLR)",
    "given": {
      "t": 1346.807,
      "text": "NDTL ₹55,000 cr · CRR 3% · SLR 18%",
      "text2": "Find CRR, 90% floor & SLR",
      "text2At": 1355.367
    },
    "prompt": {
      "t": 1360.047,
      "until": 1375.154,
      "text": "Key CRR, floor & SLR yourself"
    },
    "steps": [
      {
        "t": 1375.154,
        "text": "Ignore Repo · 55,000 × 3% = ₹1,650 cr",
        "tone": "teal"
      },
      {
        "t": 1384.694,
        "text": "90% Daily Floor = ₹1,485 cr",
        "tone": "gold"
      },
      {
        "t": 1391.494,
        "text": "18% SLR = ₹9,900 crore",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 1375.154,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1377.314,
          "k": "5"
        },
        {
          "t": 1377.464,
          "k": "5"
        },
        {
          "t": 1377.614,
          "k": "0"
        },
        {
          "t": 1377.764,
          "k": "0"
        },
        {
          "t": 1377.914,
          "k": "0"
        },
        {
          "t": 1377.994,
          "k": "×"
        },
        {
          "t": 1378.174,
          "k": "0"
        },
        {
          "t": 1378.604,
          "k": "."
        },
        {
          "t": 1379.034,
          "k": "0"
        },
        {
          "t": 1379.464,
          "k": "3"
        },
        {
          "t": 1379.894,
          "k": "="
        },
        {
          "t": 1382.794,
          "k": "×"
        },
        {
          "t": 1382.914,
          "k": "0"
        },
        {
          "t": 1383.481,
          "k": "."
        },
        {
          "t": 1384.047,
          "k": "9"
        },
        {
          "t": 1384.614,
          "k": "="
        },
        {
          "t": 1388.147,
          "k": "C"
        },
        {
          "t": 1388.247,
          "k": "5"
        },
        {
          "t": 1388.499,
          "k": "5"
        },
        {
          "t": 1388.751,
          "k": "0"
        },
        {
          "t": 1389.002,
          "k": "0"
        },
        {
          "t": 1389.254,
          "k": "0"
        },
        {
          "t": 1389.334,
          "k": "×"
        },
        {
          "t": 1389.654,
          "k": "0"
        },
        {
          "t": 1390.094,
          "k": "."
        },
        {
          "t": 1390.534,
          "k": "1"
        },
        {
          "t": 1390.974,
          "k": "8"
        },
        {
          "t": 1391.414,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1363.154,
      "end": 1375.154,
      "dur": 12.0,
      "label": "CRR, Floor & SLR?"
    },
    "facts": [
      {
        "t": 1360.047,
        "text": "NDTL ₹55,000 cr · CRR 3% · SLR 18%"
      },
      {
        "t": 1360.047,
        "text": "Repo 6% · Bank Rate 6.25%"
      }
    ],
    "factsY": 410
  },
  {
    "t0": 1395.514,
    "kind": "question",
    "heading": "Case 2 · Step 4 (Floor = ₹1,485 cr)",
    "question": "Floor: ₹1,485 cr a day",
    "question2": "Which two days fall short, by how much?",
    "question2At": 1417.394,
    "options": [],
    "revealAt": 1430.714,
    "answer": "Day 3 (−₹25 cr) & Day 4 (−₹50 cr)",
    "answer2": "Days 1, 2 & 5 sit above ₹1,485 cr",
    "answer2At": 1438.034,
    "answerTone": "rose",
    "hold": {
      "start": 1420.354,
      "end": 1430.354,
      "dur": 10.0
    },
    "facts": [
      {
        "t": 1401.5,
        "text": "Day 1: 1,700 · Day 2: 1,680"
      },
      {
        "t": 1407.314,
        "text": "Day 3: 1,460 · Day 4: 1,435"
      },
      {
        "t": 1413.0,
        "text": "Day 5: 1,720 (₹ crore)"
      }
    ],
    "factsY": 350
  },
  {
    "t0": 1444.254,
    "kind": "calcSum",
    "heading": "Case 2 · Step 5 (Day 3 Penalty)",
    "given": {
      "t": 1444.254,
      "text": "1st short day · ₹25 cr short · BR 6.25%"
    },
    "prompt": {
      "t": 1446.534,
      "until": 1464.314,
      "text": "Key Day 3 penal interest"
    },
    "steps": [
      {
        "t": 1464.314,
        "text": "25,00,00,000 × 0.0925 ÷ 365",
        "tone": "teal"
      },
      {
        "t": 1470.076,
        "text": "Day 3 Penalty = ₹63,356.16",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1464.314,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1464.364,
          "k": "2"
        },
        {
          "t": 1464.437,
          "k": "5"
        },
        {
          "t": 1464.559,
          "k": "0"
        },
        {
          "t": 1464.682,
          "k": "0"
        },
        {
          "t": 1464.804,
          "k": "0"
        },
        {
          "t": 1464.927,
          "k": "0"
        },
        {
          "t": 1465.049,
          "k": "0"
        },
        {
          "t": 1465.172,
          "k": "0"
        },
        {
          "t": 1465.294,
          "k": "0"
        },
        {
          "t": 1465.374,
          "k": "×"
        },
        {
          "t": 1465.814,
          "k": "0"
        },
        {
          "t": 1466.166,
          "k": "."
        },
        {
          "t": 1466.518,
          "k": "0"
        },
        {
          "t": 1466.87,
          "k": "9"
        },
        {
          "t": 1467.222,
          "k": "2"
        },
        {
          "t": 1467.574,
          "k": "5"
        },
        {
          "t": 1467.654,
          "k": "÷"
        },
        {
          "t": 1468.754,
          "k": "3"
        },
        {
          "t": 1469.168,
          "k": "6"
        },
        {
          "t": 1469.582,
          "k": "5"
        },
        {
          "t": 1469.996,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1452.024,
      "end": 1464.024,
      "dur": 12.0,
      "label": "Day 3 penal interest?"
    }
  },
  {
    "t0": 1474.734,
    "kind": "calcSum",
    "heading": "Case 2 · Step 6 (Day 4 & Total)",
    "given": {
      "t": 1474.734,
      "text": "2nd consecutive short day · ₹50 cr short"
    },
    "prompt": {
      "t": 1478.434,
      "until": 1496.934,
      "text": "Compute Day 4 & total penalty"
    },
    "steps": [
      {
        "t": 1496.934,
        "text": "Rate jumps to BR + 5% = 11.25%",
        "tone": "rose"
      },
      {
        "t": 1501.434,
        "text": "50 cr × 0.1125 ÷ 365 = ₹1,54,109.59",
        "tone": "teal"
      },
      {
        "t": 1511.514,
        "text": "+ ₹63,356.16 = ₹2,17,465.75 total",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1498.934,
      "maxDecimals": 5,
      "presses": [
        {
          "t": 1501.434,
          "k": "5"
        },
        {
          "t": 1501.546,
          "k": "0"
        },
        {
          "t": 1501.659,
          "k": "0"
        },
        {
          "t": 1501.772,
          "k": "0"
        },
        {
          "t": 1501.884,
          "k": "0"
        },
        {
          "t": 1501.996,
          "k": "0"
        },
        {
          "t": 1502.109,
          "k": "0"
        },
        {
          "t": 1502.222,
          "k": "0"
        },
        {
          "t": 1502.334,
          "k": "0"
        },
        {
          "t": 1502.414,
          "k": "×"
        },
        {
          "t": 1502.854,
          "k": "0"
        },
        {
          "t": 1503.23,
          "k": "."
        },
        {
          "t": 1503.606,
          "k": "1"
        },
        {
          "t": 1503.982,
          "k": "1"
        },
        {
          "t": 1504.358,
          "k": "2"
        },
        {
          "t": 1504.734,
          "k": "5"
        },
        {
          "t": 1504.814,
          "k": "÷"
        },
        {
          "t": 1505.634,
          "k": "3"
        },
        {
          "t": 1505.714,
          "k": "6"
        },
        {
          "t": 1505.794,
          "k": "5"
        },
        {
          "t": 1511.514,
          "k": "+"
        },
        {
          "t": 1512.274,
          "k": "6"
        },
        {
          "t": 1512.354,
          "k": "3"
        },
        {
          "t": 1512.434,
          "k": "3"
        },
        {
          "t": 1512.514,
          "k": "5"
        },
        {
          "t": 1512.594,
          "k": "6"
        },
        {
          "t": 1512.674,
          "k": "."
        },
        {
          "t": 1512.754,
          "k": "1"
        },
        {
          "t": 1512.834,
          "k": "6"
        },
        {
          "t": 1512.914,
          "k": "="
        }
      ],
      "layoutT": 1496.934
    },
    "hold": {
      "start": 1484.614,
      "end": 1496.614,
      "dur": 12.0,
      "label": "Day 4 & total penalty?"
    },
    "facts": [
      {
        "t": 1478.434,
        "text": "Bank Rate 6.25% · Day 3 = ₹63,356.16"
      }
    ],
    "factsY": 410
  }
];
