window.ABM_A10_CHAPTERS = window.ABM_A10_CHAPTERS || {};
window.ABM_A10_CHAPTERS[5] = [
  {
    "t0": 1101.95,
    "kind": "calcSum",
    "heading": "Linear Rule · Expected Daily Cost",
    "given": "Y = ₹200 + ₹500 X  ·  E(X) = 1.75 outages",
    "steps": [
      {
        "t": 1101.95,
        "label": "Cost formula",
        "val": "Y = 200 + 500 X"
      },
      {
        "t": 1123.89,
        "label": "Mean rule",
        "val": "E(a + bX) = a + b·E(X)"
      },
      {
        "t": 1136.13,
        "label": "Scale first",
        "val": "500 × 1.75 = ₹875"
      },
      {
        "t": 1155.61,
        "label": "Add fixed fee",
        "val": "875 + 200 = ₹1,075/day"
      }
    ],
    "calc": {
      "t": 1136.13,
      "t0": 1136.13,
      "presses": [
        {
          "t": 1141.25,
          "k": "5"
        },
        {
          "t": 1141.73,
          "k": "0"
        },
        {
          "t": 1142.21,
          "k": "0"
        },
        {
          "t": 1142.69,
          "k": "×"
        },
        {
          "t": 1143.17,
          "k": "1"
        },
        {
          "t": 1143.65,
          "k": "."
        },
        {
          "t": 1144.13,
          "k": "7"
        },
        {
          "t": 1144.61,
          "k": "5"
        },
        {
          "t": 1145.09,
          "k": "="
        },
        {
          "t": 1145.57,
          "k": "+"
        },
        {
          "t": 1146.05,
          "k": "2"
        },
        {
          "t": 1146.53,
          "k": "0"
        },
        {
          "t": 1147.01,
          "k": "0"
        },
        {
          "t": 1147.49,
          "k": "="
        }
      ]
    },
    "beats": [
      1102.0,
      1106.02,
      1119.18,
      1123.94,
      1130.1,
      1136.18
    ],
    "subBeats": [
      {
        "t": 1106.02,
        "text": "Every time Lucknow's ATM goes out"
      },
      {
        "t": 1119.18,
        "text": "So total daily cost Y equals"
      },
      {
        "t": 1130.1,
        "text": "Linear transformation rules update"
      }
    ]
  },
  {
    "t0": 1158.45,
    "kind": "cards",
    "heading": "Linear Rule · Spread & Variance",
    "cards": [
      {
        "t": 1158.45,
        "accent": "coral",
        "tag": "ADDED CONSTANT (a)",
        "big": "Vanishes",
        "sub": "Fixed shift does not change gap"
      },
      {
        "t": 1175.81,
        "accent": "gold",
        "tag": "STD DEVIATION",
        "big": "|b| · SD(X)",
        "sub": "Multiplier stays as |b|"
      },
      {
        "t": 1189.97,
        "accent": "teal",
        "tag": "VARIANCE",
        "big": "b² · Var(X)",
        "sub": "Multiplier is squared"
      }
    ],
    "subBeats": [
      {
        "t": 1161.14,
        "text": "Adding a fixed two hundred rupee"
      },
      {
        "t": 1170.12,
        "text": "Did the gap between a busy"
      },
      {
        "t": 1193.21,
        "text": "Ignore letters: added drops, multiplier squares"
      },
      {
        "t": 1195.28,
        "text": "One writes a times X plus"
      },
      {
        "t": 1200.48,
        "text": "So do not learn the letter."
      },
      {
        "t": 1202.48,
        "text": "The number that is added disappears."
      },
      {
        "t": 1205.04,
        "text": "The number that multiplies X stays"
      }
    ],
    "beats": [
      1158.5,
      1161.14,
      1170.12,
      1175.86,
      1193.26,
      1195.28,
      1200.48,
      1202.48,
      1205.04
    ]
  },
  {
    "t0": 1209.79,
    "kind": "cards",
    "heading": "Bar Chart & Lucknow Cost Spread",
    "cards": [
      {
        "t": 1209.79,
        "accent": "teal",
        "tag": "DISCRETE BAR CHART",
        "big": "∑ Heights = 1",
        "sub": "Each bar height = P(x)"
      },
      {
        "t": 1237.03,
        "accent": "gold",
        "tag": "DAILY COST SD",
        "big": "₹609.80",
        "sub": "500 × 1.2196 (drop ₹200)"
      }
    ],
    "subBeats": [
      {
        "t": 1217.58,
        "text": "When any discrete probability table"
      },
      {
        "t": 1227.83,
        "text": "Shift → mean alone · Scale → spread & b² Var"
      },
      {
        "t": 1240.28,
        "text": "Standard deviation of outages X was"
      },
      {
        "t": 1244.86,
        "text": "Multiply by five hundred: ignoring"
      }
    ],
    "beats": [
      1209.84,
      1217.58,
      1227.88,
      1237.08,
      1240.28,
      1244.86
    ]
  },
  {
    "t0": 1255.81,
    "kind": "question",
    "heading": "Exam Favorite · Variance of 4X + 2",
    "question": "If Var(X) = 3, what is Var(4X + 2)?",
    "options": [
      {
        "k": "A",
        "text": "14  (4 × 3 + 2)",
        "t": 1258.67
      },
      {
        "k": "B",
        "text": "48  (4² × 3)",
        "t": 1264.73
      }
    ],
    "hold": {
      "start": 1266.14,
      "end": 1278.14,
      "dur": 12.0
    },
    "answerT": 1278.31,
    "correct": "B",
    "answerText": "Var(4X + 2) = 48",
    "answerSub": "+2 drops out · 4 × 4 = 16 · 16 × 3 = 48",
    "beats": [
      1255.86,
      1278.36,
      1281.42,
      1286.14,
      1289.66,
      1294.12
    ],
    "subBeats": [
      {
        "t": 1281.42,
        "text": "The multiplier four gets squared: four"
      },
      {
        "t": 1286.14,
        "text": "Now multiply sixteen times three to"
      },
      {
        "t": 1289.66,
        "text": "Never multiply three by four to"
      }
    ]
  },
  {
    "t0": 1303.406,
    "kind": "list",
    "heading": "Case Study · Jamshedpur POS Tickets",
    "rows": [
      {
        "t": 1303.406,
        "k": "0 Tickets",
        "v": "P(0) = 0.20",
        "accent": "gold"
      },
      {
        "t": 1332.701,
        "k": "1 Ticket",
        "v": "P(1) = 0.50",
        "accent": "teal"
      },
      {
        "t": 1335.166,
        "k": "2 Tickets",
        "v": "P(2) = k  (missing)",
        "accent": "coral"
      },
      {
        "t": 1337.846,
        "k": "Daily Cost",
        "v": "C = ₹100 + ₹400 X",
        "accent": "gold"
      }
    ],
    "beats": [
      1303.456,
      1309.0,
      1317.856,
      1326.08,
      1337.896,
      1349.92
    ],
    "subBeats": [
      {
        "t": 1309.0,
        "text": "Meet Branch Manager Dipankar, Credit"
      },
      {
        "t": 1326.08,
        "text": "Tickets X run from zero to"
      },
      {
        "t": 1349.92,
        "text": "Let us work through five exam-style"
      }
    ]
  },
  {
    "t0": 1353.426,
    "kind": "question",
    "heading": "Case Q1 · Find Missing Probability k",
    "question": "P(0) = 0.20, P(1) = 0.50, P(2) = k. What is k?",
    "options": [
      {
        "k": "A",
        "text": "0.70",
        "t": 1355.066
      },
      {
        "k": "B",
        "text": "0.30",
        "t": 1356.986
      }
    ],
    "hold": {
      "start": 1361.856,
      "end": 1371.856,
      "dur": 10.0
    },
    "answerT": 1372.166,
    "correct": "B",
    "answerText": "k = 0.30",
    "answerSub": "0.20 + 0.50 = 0.70 → 1 − 0.70 = 0.30",
    "beats": [
      1353.476,
      1372.216,
      1377.58
    ],
    "subBeats": [
      {
        "t": 1377.58,
        "text": "Subtract from one: one minus zero"
      }
    ]
  },
  {
    "t0": 1388.946,
    "kind": "question",
    "heading": "Case Q2 · Expected Daily Tickets E(X)",
    "question": "0(0.20), 1(0.50), 2(0.30). Calculate E(X):",
    "options": [
      {
        "k": "A",
        "text": "1.0 ticket",
        "t": 1395.448
      },
      {
        "k": "B",
        "text": "1.1 tickets",
        "t": 1390.046
      }
    ],
    "hold": {
      "start": 1404.296,
      "end": 1419.296,
      "dur": 15.0
    },
    "answerT": 1419.606,
    "correct": "B",
    "answerText": "E(X) = 1.1 tickets/day",
    "answerSub": "0 + 0.50 + 0.60 = 1.1 (not unweighted 1.0)",
    "beats": [
      1388.996,
      1419.656,
      1432.34,
      1439.56
    ],
    "subBeats": [
      {
        "t": 1432.34,
        "text": "Add them: zero plus zero point"
      },
      {
        "t": 1439.56,
        "text": "Many pick one point zero by"
      }
    ]
  },
  {
    "t0": 1445.766,
    "kind": "question",
    "heading": "Case Q3 · Variance & SD of Tickets",
    "question": "With E(X) = 1.1 and 0(0.20), 1(0.50), 2(0.30), find Var & SD:",
    "options": [
      {
        "k": "A",
        "text": "Var = 0.60 · SD = 0.77",
        "t": 1450.326
      },
      {
        "k": "B",
        "text": "Var = 0.49 · SD = 0.70",
        "t": 1451.106
      }
    ],
    "hold": {
      "start": 1455.946,
      "end": 1485.946,
      "dur": 30.0
    },
    "answerT": 1486.266,
    "correct": "B",
    "answerText": "Var = 0.49  ·  SD = 0.70 tickets",
    "answerSub": "E(X²)=1.70 · 1.1²=1.21 · 1.70−1.21=0.49 · √0.49=0.70",
    "beats": [
      1445.816,
      1486.316,
      1506.556,
      1512.8,
      1519.62,
      1526.68
    ],
    "subBeats": [
      {
        "t": 1512.8,
        "text": "Subtract: one point seven zero minus"
      },
      {
        "t": 1519.62,
        "text": "Press square root on zero point"
      },
      {
        "t": 1526.68,
        "text": "Watch out for zero point six"
      }
    ]
  },
  {
    "t0": 1534.306,
    "kind": "question",
    "heading": "Case Q4 · Expected Daily Support Cost",
    "question": "C = 100 + 400X, with E(X) = 1.1. Find E(C):",
    "options": [
      {
        "k": "A",
        "text": "₹440/day",
        "t": 1538.694
      },
      {
        "k": "B",
        "text": "₹540/day",
        "t": 1534.406
      }
    ],
    "hold": {
      "start": 1545.046,
      "end": 1555.046,
      "dur": 10.0
    },
    "answerT": 1555.306,
    "correct": "B",
    "answerText": "E(C) = ₹540/day",
    "answerSub": "400 × 1.1 = 440, plus ₹100 fixed fee = ₹540",
    "beats": [
      1534.356,
      1555.356,
      1565.42
    ],
    "subBeats": [
      {
        "t": 1565.42,
        "text": "A common slip is stopping at"
      }
    ]
  },
  {
    "t0": 1570.866,
    "kind": "question",
    "heading": "Case Q5 · SD of Daily Support Cost",
    "question": "C = 100 + 400X, with SD(X) = 0.70. Find SD(C):",
    "options": [
      {
        "k": "A",
        "text": "₹280",
        "t": 1574.986
      },
      {
        "k": "B",
        "text": "₹380",
        "t": 1578.908
      }
    ],
    "hold": {
      "start": 1585.036,
      "end": 1595.036,
      "dur": 10.0
    },
    "answerT": 1595.266,
    "correct": "A",
    "answerText": "SD(C) = ₹280",
    "answerSub": "₹100 shift drops out · 400 × 0.70 = ₹280",
    "beats": [
      1570.916,
      1595.316,
      1599.46,
      1604.22
    ],
    "subBeats": [
      {
        "t": 1599.46,
        "text": "Multiply four hundred times zero point"
      },
      {
        "t": 1604.22,
        "text": "Many officers slip here and pick"
      }
    ]
  }
];
