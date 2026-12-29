window.C06_CHAPTERS = window.C06_CHAPTERS || {};
window.C06_CHAPTERS[6] = [
  {
    "t0": 1181.699,
    "kind": "calcSum",
    "heading": "IIBF Drill · Q1: Reverse BPV",
    "given": {
      "t": 1181.699,
      "text": "Book drops ₹36,000 when yields rise 0.20%"
    },
    "prompt": {
      "t": 1192.619,
      "until": 1202.459,
      "text": "No options — compute BPV"
    },
    "steps": [
      {
        "t": 1202.459,
        "text": "0.20% = 20 bps → 36,000 ÷ 20 = ₹1,800 / bp",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1202.459,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1207.699,
          "k": "3"
        },
        {
          "t": 1207.974,
          "k": "6"
        },
        {
          "t": 1208.249,
          "k": "0"
        },
        {
          "t": 1208.524,
          "k": "0"
        },
        {
          "t": 1208.799,
          "k": "0"
        },
        {
          "t": 1209.074,
          "k": "÷"
        },
        {
          "t": 1209.349,
          "k": "2"
        },
        {
          "t": 1209.624,
          "k": "0"
        },
        {
          "t": 1209.899,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1194.239,
      "end": 1202.239,
      "dur": 8.0
    }
  },
  {
    "t0": 1209.999,
    "kind": "calcSum",
    "heading": "IIBF Drill · Q2: Coupon Distractor",
    "given": {
      "t": 1209.999,
      "text": "Annual bond · 9% coupon · 10% YTM · MacD = 4.4 yrs"
    },
    "prompt": {
      "t": 1220.479,
      "until": 1230.579,
      "text": "Find Modified Duration"
    },
    "steps": [
      {
        "t": 1230.579,
        "text": "MD = 4.4 ÷ 1.10 = 4.00  (ignore 9% coupon)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1230.579,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1230.579,
          "k": "4"
        },
        {
          "t": 1230.969,
          "k": "."
        },
        {
          "t": 1231.359,
          "k": "4"
        },
        {
          "t": 1231.749,
          "k": "÷"
        },
        {
          "t": 1232.139,
          "k": "1"
        },
        {
          "t": 1232.529,
          "k": "."
        },
        {
          "t": 1232.919,
          "k": "1"
        },
        {
          "t": 1233.309,
          "k": "0"
        },
        {
          "t": 1233.699,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1222.389,
      "end": 1230.389,
      "dur": 8.0
    }
  },
  {
    "t0": 1236.999,
    "kind": "question",
    "heading": "IIBF Drill · Q3: Three Statements",
    "question": "Check these three duration statements:",
    "question2": "Which statement(s) are correct?",
    "question2At": 1250.739,
    "options": [
      {
        "t": 1239.299,
        "text": "1. Zero-coupon D = Maturity",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1242.999,
        "text": "2. Higher coupon → longer D",
        "correct": false
      },
      {
        "t": 1246.619,
        "text": "3. Coupon bond D > Maturity",
        "correct": false
      }
    ],
    "revealAt": 1258.439,
    "answer": "Only Statement 1 is Correct",
    "answer2": "Higher Cpn Shortens D · Coupon D < Maturity",
    "answer2At": 1259.879,
    "answerTone": "teal",
    "hold": {
      "start": 1252.199,
      "end": 1258.199,
      "dur": 6.0
    }
  },
  {
    "t0": 1266.139,
    "kind": "calcSum",
    "heading": "IIBF Drill · Q4: Single-Bond BPV",
    "given": {
      "t": 1266.139,
      "text": "FV ₹1,000 · Market Price ₹950 · MD = 4"
    },
    "prompt": {
      "t": 1276.459,
      "until": 1288.119,
      "text": "Compute BPV using market price"
    },
    "steps": [
      {
        "t": 1288.119,
        "text": "950 × 4 × 0.0001 = ₹0.38 (38 paise)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1288.119,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1289.439,
          "k": "9"
        },
        {
          "t": 1289.811,
          "k": "5"
        },
        {
          "t": 1290.182,
          "k": "0"
        },
        {
          "t": 1290.554,
          "k": "×"
        },
        {
          "t": 1290.926,
          "k": "4"
        },
        {
          "t": 1291.297,
          "k": "×"
        },
        {
          "t": 1291.669,
          "k": "0"
        },
        {
          "t": 1292.041,
          "k": "."
        },
        {
          "t": 1292.412,
          "k": "0"
        },
        {
          "t": 1292.784,
          "k": "0"
        },
        {
          "t": 1293.156,
          "k": "0"
        },
        {
          "t": 1293.527,
          "k": "1"
        },
        {
          "t": 1293.899,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1277.879,
      "end": 1287.879,
      "dur": 10.0
    }
  },
  {
    "t0": 1294.979,
    "kind": "calcSum",
    "heading": "IIBF Drill · Q5: Semi-Annual Mini-Case",
    "given": {
      "t": 1294.979,
      "text": "Half-yearly G-Sec · MacD 5.20 · YTM 8% · Yield −25 bps"
    },
    "prompt": {
      "t": 1306.059,
      "until": 1320.979,
      "text": "Approximate % price change"
    },
    "steps": [
      {
        "t": 1320.979,
        "text": "MD = 5.20 ÷ 1.04 = 5.00 → Rise of +1.25%",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 1320.979,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1322.305,
          "k": "5"
        },
        {
          "t": 1322.843,
          "k": "."
        },
        {
          "t": 1323.381,
          "k": "2"
        },
        {
          "t": 1323.919,
          "k": "0"
        },
        {
          "t": 1324.458,
          "k": "÷"
        },
        {
          "t": 1324.996,
          "k": "1"
        },
        {
          "t": 1325.534,
          "k": "."
        },
        {
          "t": 1326.072,
          "k": "0"
        },
        {
          "t": 1326.61,
          "k": "4"
        },
        {
          "t": 1327.148,
          "k": "×"
        },
        {
          "t": 1327.686,
          "k": "0"
        },
        {
          "t": 1328.225,
          "k": "."
        },
        {
          "t": 1328.763,
          "k": "2"
        },
        {
          "t": 1329.301,
          "k": "5"
        },
        {
          "t": 1329.839,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1308.759,
      "end": 1320.759,
      "dur": 12.0
    }
  },
  {
    "t0": 1329.919,
    "kind": "calcSum",
    "heading": "IIBF Drill · Q6: Portfolio MD",
    "given": {
      "t": 1329.919,
      "text": "₹6 cr @ MD 3.0  +  ₹4 cr @ MD 5.5"
    },
    "prompt": {
      "t": 1338.259,
      "until": 1350.964,
      "text": "Compute MV-weighted Portfolio MD"
    },
    "steps": [
      {
        "t": 1350.964,
        "text": "0.6 × 3.0 + 0.4 × 5.5 = 1.8 + 2.2 = 4.00",
        "tone": "gold"
      },
      {
        "t": 1358.959,
        "text": "Plain average 4.25 is the trap!",
        "tone": "rose"
      }
    ],
    "calc": {
      "t": 1350.964,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1351.02,
          "k": "1"
        },
        {
          "t": 1352.111,
          "k": "."
        },
        {
          "t": 1353.203,
          "k": "8"
        },
        {
          "t": 1354.294,
          "k": "+"
        },
        {
          "t": 1355.385,
          "k": "2"
        },
        {
          "t": 1356.476,
          "k": "."
        },
        {
          "t": 1357.568,
          "k": "2"
        },
        {
          "t": 1358.659,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1340.709,
      "end": 1350.709,
      "dur": 10.0
    }
  },
  {
    "t0": 1362.219,
    "kind": "mindMap",
    "heading": "Class Mind Map · Four Risk Tools",
    "hubTitle": "Bond Risk",
    "doneAt": 1374.499,
    "branches": [
      {
        "t": 1362.219,
        "label": "Macaulay",
        "big": "Years",
        "sub": "D ≤ Maturity",
        "tone": "gold"
      },
      {
        "t": 1364.219,
        "label": "Modified",
        "big": "Percent",
        "sub": "MacD ÷ (1+y/m)",
        "tone": "teal"
      },
      {
        "t": 1367.419,
        "label": "BPV / PV01",
        "big": "Rupees",
        "sub": "MV×MD×0.0001",
        "tone": "gold"
      },
      {
        "t": 1369.939,
        "label": "Portfolio",
        "big": "Weighted",
        "sub": "Σ(wᵢ·MDᵢ)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1380.439,
    "kind": "safeEnd",
    "title": "Practice Sum",
    "body": "₹10 cr · MD 4.5 · +10 bps → BPV & loss?",
    "title2": "Next Class Teaser",
    "title2At": 1390.519,
    "body2": "−₹2 cr by noon: who stops him?",
    "body2At": 1390.519,
    "tone": "gold"
  },
  {
    "t0": 1400.479,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1405.619,
    "tone": "gold"
  }
];
