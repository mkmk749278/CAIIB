window.ABM_A10_CHAPTERS = window.ABM_A10_CHAPTERS || {};
window.ABM_A10_CHAPTERS[5] = [
  {
    "t0": 1101.95,
    "kind": "calcSum",
    "heading": "Linear Rule · Expected Daily Cost",
    "given": {
      "t": 1101.95,
      "text": "Y = ₹200 + ₹500 X  ·  E(X) = 1.75 outages"
    },
    "steps": [
      {
        "t": 1101.95,
        "label": "Cost formula",
        "val": "Y = 200 + 500 X",
        "text": "₹500 per ATM outage",
        "text2At": 1110.5,
        "text2": "+ ₹200 fixed monitoring fee",
        "text3At": 1118.5,
        "text3": "Cost: Y = 200 + 500X"
      },
      {
        "t": 1123.89,
        "text": "Mean rule: E(a + bX) = a + b·E(X)"
      },
      {
        "t": 1136.13,
        "text": "Scale first: 500 × 1.75 = ₹875"
      },
      {
        "t": 1155.61,
        "text": "875 + 200 = ₹1,075/day"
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
      1102,
      1106.02,
      1119.18,
      1123.94,
      1130.1,
      1136.18
    ],
    "subBeats": [
      {
        "t": 1102.5,
        "text": "₹500 emergency van per outage"
      },
      {
        "t": 1110.5,
        "text": "+ ₹200 fixed daily fee"
      },
      {
        "t": 1118.5,
        "text": "Total cost: Y = 200 + 500X"
      },
      {
        "t": 1129.5,
        "text": "Linear rule updates mean fast"
      },
      {
        "t": 1142,
        "text": "500 × 1.75 = ₹875"
      },
      {
        "t": 1148.5,
        "text": "875 + 200 = ₹1,075/day"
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
        "tag": "CONSTANT (a)",
        "tone": "coral",
        "label": "CONSTANT (a)",
        "body": "Vanishes · No spread effect"
      },
      {
        "t": 1175.81,
        "accent": "gold",
        "tag": "SD",
        "tone": "gold",
        "label": "SD",
        "body": "|b| · SD(X) · Scales by |b|"
      },
      {
        "t": 1189.97,
        "accent": "teal",
        "tag": "VARIANCE",
        "tone": "teal",
        "label": "VARIANCE",
        "body": "b² · Var(X) · Scales by b²"
      }
    ],
    "subBeats": [
      {
        "t": 1161.14,
        "text": "Fixed ₹200 shifts every day equally"
      },
      {
        "t": 1170.12,
        "text": "Fixed fee never changes spread"
      },
      {
        "t": 1183,
        "text": "Drop a · SD × |b| · Var × b²"
      },
      {
        "t": 1193.21,
        "text": "Ignore letters: added drops, multiplier squares"
      },
      {
        "t": 1195.28,
        "text": "Textbooks write aX + b or"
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
        "text": "Multiplier stays: scales SD by |b|,"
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
        "sub": "Each bar height = P(x)",
        "tone": "teal",
        "label": "DISCRETE BAR CHART"
      },
      {
        "t": 1237.03,
        "accent": "gold",
        "tag": "DAILY COST SD",
        "big": "₹609.80",
        "sub": "500 × 1.2196 (drop ₹200)",
        "tone": "gold",
        "label": "DAILY COST SD"
      }
    ],
    "subBeats": [
      {
        "t": 1217.58,
        "text": "Adding a constant shifts the whole bar chart"
      },
      {
        "t": 1227.83,
        "text": "Shift → mean alone · Scale → spread & b² Var"
      },
      {
        "t": 1240.28,
        "text": "Outages SD(X) = 1.2196 outages/day"
      },
      {
        "t": 1244.86,
        "text": "SD(Y) = 500 × 1.2196 = ₹609.80 (ignore +200)"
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
        "t": 1258.67,
        "correct": false
      },
      {
        "k": "B",
        "text": "48  (4² × 3)",
        "t": 1264.73,
        "correct": true
      }
    ],
    "hold": {
      "start": 1266.14,
      "end": 1278.14,
      "dur": 12
    },
    "correct": "B",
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
        "text": "Square 4: 4² = 16 (drop +2)"
      },
      {
        "t": 1286.5,
        "text": "Var(4X+2) = 16 × 3 = 48"
      },
      {
        "t": 1294.5,
        "text": "Test fee changes in one step"
      }
    ],
    "revealAt": 1278.31,
    "answer": "Var(4X + 2) = 48",
    "answer2": "+2 drops out · 4 × 4 = 16 · 16 × 3 = 48",
    "answer2At": 1283.31
  },
  {
    "t0": 1303.406,
    "kind": "list",
    "heading": "Case Study · Jamshedpur POS Tickets",
    "beats": [
      1303.456,
      1309,
      1317.856,
      1326.08,
      1337.896,
      1349.92
    ],
    "subBeats": [
      {
        "t": 1309,
        "text": "Jamshedpur POS merchant scheme"
      },
      {
        "t": 1317.5,
        "text": "3-row daily service-ticket table"
      },
      {
        "t": 1326.08,
        "text": "Tickets X: 0(0.20), 1(0.50), 2(k)"
      },
      {
        "t": 1349.92,
        "text": "Five exam questions ahead"
      }
    ],
    "items": [
      {
        "t": 1303.406,
        "text": "0 Tickets: P(0) = 0.20",
        "tone": "gold"
      },
      {
        "t": 1332.1,
        "text": "1 Ticket: P(1) = 0.50",
        "tone": "teal"
      },
      {
        "t": 1334.8,
        "text": "2 Tickets: P(2) = k",
        "tone": "coral"
      },
      {
        "t": 1337.8,
        "text": "Cost: C = ₹100 + ₹400X",
        "tone": "gold"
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
        "t": 1355.066,
        "correct": false
      },
      {
        "k": "B",
        "text": "0.30",
        "t": 1356.986,
        "correct": true
      }
    ],
    "hold": {
      "start": 1361.856,
      "end": 1371.856,
      "dur": 10
    },
    "correct": "B",
    "beats": [
      1353.476,
      1372.216,
      1377.58
    ],
    "subBeats": [
      {
        "t": 1377.58,
        "text": "k = 1 − (0.20 + 0.50) = 1 − 0.70 = 0.30"
      }
    ],
    "revealAt": 1372.166,
    "answer": "k = 0.30",
    "answer2": "0.20 + 0.50 = 0.70 → 1 − 0.70 = 0.30",
    "answer2At": 1377.17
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
        "t": 1395.448,
        "correct": false
      },
      {
        "k": "B",
        "text": "1.1 tickets",
        "t": 1390.046,
        "correct": true
      }
    ],
    "hold": {
      "start": 1404.296,
      "end": 1419.296,
      "dur": 15
    },
    "correct": "B",
    "beats": [
      1388.996,
      1419.656,
      1432.34,
      1439.56
    ],
    "subBeats": [
      {
        "t": 1400,
        "text": "Table: 0(0.20), 1(0.50), 2(0.30) → find E(X)"
      },
      {
        "t": 1421,
        "text": "0×0.20 + 1×0.50 + 2×0.30 = 0 + 0.50 + 0.60"
      },
      {
        "t": 1432.34,
        "text": "E(X) = 0 + 0.50 + 0.60 = 1.1 tickets/day"
      },
      {
        "t": 1439.56,
        "text": "Trap: 1.0 uses unweighted average of 0, 1, 2"
      }
    ],
    "revealAt": 1419.606,
    "answer": "E(X) = 1.1 tickets/day",
    "answer2": "0 + 0.50 + 0.60 = 1.1 (not unweighted 1.0)",
    "answer2At": 1424.61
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
        "t": 1450.326,
        "correct": false
      },
      {
        "k": "B",
        "text": "Var = 0.49 · SD = 0.70",
        "t": 1451.106,
        "correct": true
      }
    ],
    "hold": {
      "start": 1455.946,
      "end": 1485.946,
      "dur": 30
    },
    "correct": "B",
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
        "t": 1488,
        "text": "E(X²) = 0 + 1²(0.5) + 2²(0.3)"
      },
      {
        "t": 1497,
        "text": "E(X²) = 0.50 + 1.20 = 1.70"
      },
      {
        "t": 1505,
        "text": "μ² = 1.1 × 1.1 = 1.21"
      },
      {
        "t": 1512.8,
        "text": "Var = 1.70 − 1.21 = 0.49"
      },
      {
        "t": 1519.62,
        "text": "SD = √0.49 = 0.70 tickets"
      },
      {
        "t": 1526.68,
        "text": "Trap: 0.60 forgets μ²"
      }
    ],
    "revealAt": 1486.266,
    "answer": "Var = 0.49  ·  SD = 0.70 tickets",
    "answer2": "E(X²)=1.70 · 1.1²=1.21 · 1.70−1.21=0.49 · √0.49=0.70",
    "answer2At": 1491.27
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
        "t": 1538.694,
        "correct": false
      },
      {
        "k": "B",
        "text": "₹540/day",
        "t": 1534.406,
        "correct": true
      }
    ],
    "hold": {
      "start": 1545.046,
      "end": 1555.046,
      "dur": 10
    },
    "correct": "B",
    "beats": [
      1534.356,
      1555.356,
      1565.42
    ],
    "subBeats": [
      {
        "t": 1556.5,
        "text": "E(C) = 100 + 400(1.1) = 100 + 440 = ₹540/day"
      },
      {
        "t": 1565.42,
        "text": "Trap: ₹440 forgets the ₹100 fixed software fee"
      }
    ],
    "revealAt": 1555.306,
    "answer": "E(C) = ₹540/day",
    "answer2": "400 × 1.1 = 440, plus ₹100 fixed fee = ₹540",
    "answer2At": 1560.31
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
        "t": 1574.986,
        "correct": true
      },
      {
        "k": "B",
        "text": "₹380",
        "t": 1578.908,
        "correct": false
      }
    ],
    "hold": {
      "start": 1585.036,
      "end": 1595.036,
      "dur": 10
    },
    "correct": "A",
    "beats": [
      1570.916,
      1595.316,
      1599.46,
      1604.22
    ],
    "subBeats": [
      {
        "t": 1599.46,
        "text": "SD(C) = 400 × 0.70 = ₹280 (drop fixed ₹100)"
      },
      {
        "t": 1604.22,
        "text": "Trap: ₹380 wrongly adds the ₹100 fixed fee"
      }
    ],
    "revealAt": 1595.266,
    "answer": "SD(C) = ₹280",
    "answer2": "₹100 shift drops out · 400 × 0.70 = ₹280",
    "answer2At": 1600.27
  }
];
