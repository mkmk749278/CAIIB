window.C09_CHAPTERS = window.C09_CHAPTERS || {};
window.C09_CHAPTERS[5] = [
  {
    "t0": 1097.609,
    "kind": "cards",
    "heading": "Exam Case · South Bank Clients",
    "cards": [
      {
        "t": 1097.609,
        "label": "Client A · Importer",
        "big": "£20,000 Call",
        "sub": "Client A · Importer",
        "sub2": "K=108.50 · P=₹1.25/£",
        "sub2At": 1101.849,
        "tone": "gold",
        "highlight": true,
        "sub3": "Expiry FBIL = ₹110.60",
        "sub3At": 1126.442
      },
      {
        "t": 1113.049,
        "label": "Client B · Exporter",
        "big": "$15,000 Put",
        "sub": "K=86.40 · Total P=₹12k",
        "sub2": "Expiry FBIL = ₹85.20",
        "sub2At": 1128.889,
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1130.749,
    "kind": "question",
    "heading": "Case Step 1 · Client A Call",
    "question": "GBP Call · K=108.50 · P=1.25 · S=110.60",
    "options": [
      {
        "t": 1133.309,
        "text": "ITM · BE ₹109.75",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1133.309,
        "text": "OTM · BE ₹107.25",
        "correct": false
      }
    ],
    "revealAt": 1140.649,
    "answer": "ITM (110.60 > 108.50)",
    "answer2": "BE = 108.50 + 1.25 = ₹109.75",
    "answer2At": 1143.389,
    "answerTone": "gold",
    "hold": {
      "start": 1135.429,
      "end": 1140.429,
      "dur": 5.0
    }
  },
  {
    "t0": 1149.749,
    "kind": "calcSum",
    "heading": "Case Step 2 · Client A Net Profit",
    "steps": [
      {
        "t": 1149.749,
        "text": "£20,000 Call · K=108.50 · P=1.25 · S=110.60",
        "tone": "neutral"
      },
      {
        "t": 1165.269,
        "text": "Payoff = 110.60 − 108.50 = ₹2.10",
        "tone": "neutral"
      },
      {
        "t": 1169.969,
        "text": "Net / £ = 2.10 − 1.25 = ₹0.85",
        "tone": "teal"
      },
      {
        "t": 1175.369,
        "text": "0.85 × 20,000 = ₹17,000",
        "text2": "Buyer +₹17,000 · Writer −₹17,000",
        "text2At": 1177.249,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1165.269,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 1165.569,
          "k": "1"
        },
        {
          "t": 1165.992,
          "k": "1"
        },
        {
          "t": 1166.414,
          "k": "0"
        },
        {
          "t": 1166.837,
          "k": "."
        },
        {
          "t": 1167.26,
          "k": "6"
        },
        {
          "t": 1167.683,
          "k": "-"
        },
        {
          "t": 1168.105,
          "k": "1"
        },
        {
          "t": 1168.528,
          "k": "0"
        },
        {
          "t": 1168.951,
          "k": "8"
        },
        {
          "t": 1169.374,
          "k": "."
        },
        {
          "t": 1169.796,
          "k": "5"
        },
        {
          "t": 1170.219,
          "k": "-"
        },
        {
          "t": 1170.642,
          "k": "1"
        },
        {
          "t": 1171.064,
          "k": "."
        },
        {
          "t": 1171.487,
          "k": "2"
        },
        {
          "t": 1171.91,
          "k": "5"
        },
        {
          "t": 1172.333,
          "k": "×"
        },
        {
          "t": 1172.755,
          "k": "2"
        },
        {
          "t": 1173.178,
          "k": "0"
        },
        {
          "t": 1173.601,
          "k": "0"
        },
        {
          "t": 1174.024,
          "k": "0"
        },
        {
          "t": 1174.446,
          "k": "0"
        },
        {
          "t": 1174.869,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1155.029,
      "end": 1165.029,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1179.349,
    "kind": "calcSum",
    "heading": "Case Step 3 · Client B Net Profit",
    "steps": [
      {
        "t": 1179.349,
        "text": "$15k Put · K=86.40 · S=85.20 · Total P=₹12k",
        "text2": "$15k Put · K=86.40 · S=85.20 · P=₹12k → ?",
        "text2At": 1190.769,
        "tone": "neutral"
      },
      {
        "t": 1205.009,
        "text": "Gross = (86.40 − 85.20) × 15k = ₹18,000",
        "tone": "teal"
      },
      {
        "t": 1212.369,
        "text": "Net = 18,000 − 12,000 = ₹6,000",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1205.009,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 1205.309,
          "k": "8"
        },
        {
          "t": 1205.323,
          "k": "6"
        },
        {
          "t": 1205.338,
          "k": "."
        },
        {
          "t": 1205.352,
          "k": "4"
        },
        {
          "t": 1205.366,
          "k": "-"
        },
        {
          "t": 1205.38,
          "k": "8"
        },
        {
          "t": 1205.395,
          "k": "5"
        },
        {
          "t": 1205.409,
          "k": "."
        },
        {
          "t": 1205.423,
          "k": "2"
        },
        {
          "t": 1205.438,
          "k": "×"
        },
        {
          "t": 1205.452,
          "k": "1"
        },
        {
          "t": 1205.466,
          "k": "5"
        },
        {
          "t": 1205.48,
          "k": "0"
        },
        {
          "t": 1205.495,
          "k": "0"
        },
        {
          "t": 1205.509,
          "k": "0"
        },
        {
          "t": 1205.523,
          "k": "-"
        },
        {
          "t": 1205.538,
          "k": "1"
        },
        {
          "t": 1205.552,
          "k": "2"
        },
        {
          "t": 1205.566,
          "k": "0"
        },
        {
          "t": 1205.58,
          "k": "0"
        },
        {
          "t": 1205.595,
          "k": "0"
        },
        {
          "t": 1205.609,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1192.749,
      "end": 1204.749,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1216.549,
    "kind": "question",
    "heading": "Case Step 4 · If USD = ₹87.10",
    "question": "Put K=86.40, Total P=₹12k. If S=87.10?",
    "options": [
      {
        "t": 1220.389,
        "text": "Only ₹12,000 premium",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1220.389,
        "text": "₹0.70/$ + premium",
        "correct": false
      }
    ],
    "revealAt": 1227.409,
    "answer": "Only ₹12,000 premium — lapses",
    "answer2": "Forward loses ₹0.70 / $",
    "answer2At": 1231.729,
    "answerTone": "teal",
    "hold": {
      "start": 1222.139,
      "end": 1227.139,
      "dur": 5.0
    }
  },
  {
    "t0": 1236.789,
    "kind": "question",
    "heading": "Exam Q1 · 3 Statements",
    "question": "5 Exam-Style Questions · Q1:",
    "question2": "Call: K=₹600 · P=₹50 · S=₹635",
    "question2At": 1242.129,
    "options": [
      {
        "t": 1240.029,
        "text": "1. IV = ₹35",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1250.294,
        "text": "2. TV = ₹15",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1252.635,
        "text": "3. Max loss = ₹600",
        "correct": false
      }
    ],
    "revealAt": 1263.714,
    "answer": "1 and 2 are correct",
    "answer2": "Buyer max loss = ₹50 premium",
    "answer2At": 1265.129,
    "answerTone": "teal",
    "hold": {
      "start": 1257.539,
      "end": 1263.539,
      "dur": 6.0
    }
  },
  {
    "t0": 1268.289,
    "kind": "calcSum",
    "heading": "Exam Q2 · Reverse Strike",
    "steps": [
      {
        "t": 1268.289,
        "text": "ITM Call · S = ₹92.40 · IV = ₹1.65",
        "tone": "neutral"
      },
      {
        "t": 1276.249,
        "text": "What is the Strike (K)?",
        "tone": "neutral"
      },
      {
        "t": 1286.989,
        "text": "K = 92.40 − 1.65 = ₹90.75",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1277.559,
      "end": 1286.559,
      "dur": 9.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1291.449,
    "kind": "question",
    "heading": "Exam Q3 · False Statement",
    "question": "Which statement is FALSE?",
    "options": [
      {
        "t": 1294.961,
        "text": "1. Vol ↑ lifts both",
        "correct": false
      },
      {
        "t": 1298.989,
        "text": "2. Spot & put opposite",
        "correct": false
      },
      {
        "t": 1304.529,
        "text": "3. Prem ↑ makes ITM",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 1316.329,
    "answer": "Statement 3 is FALSE",
    "answer2": "Only Spot vs Strike decides",
    "answer2At": 1317.409,
    "answerTone": "coral",
    "hold": {
      "start": 1309.989,
      "end": 1315.989,
      "dur": 6.0
    }
  },
  {
    "t0": 1321.249,
    "kind": "question",
    "heading": "Exam Q4 · Put Max Profit",
    "question": "Put: K = ₹400, P = ₹22. Max profits?",
    "options": [
      {
        "t": 1326.449,
        "text": "Buyer ₹378 · Seller ₹22",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1326.449,
        "text": "Buyer ₹400 · Seller ₹378",
        "correct": false
      }
    ],
    "revealAt": 1336.119,
    "answer": "Buyer max = ₹378 (at S=0)",
    "answer2": "Seller max = ₹22 (premium)",
    "answer2At": 1340.589,
    "answerTone": "gold",
    "hold": {
      "start": 1329.889,
      "end": 1335.889,
      "dur": 6.0
    }
  },
  {
    "t0": 1343.349,
    "kind": "calcSum",
    "heading": "Exam Q5 · Total Premium",
    "steps": [
      {
        "t": 1343.349,
        "text": "Call · 200 sh · K=310 · Total P=₹2,600",
        "text2": "Call · 200 sh · K=310 · P=₹2,600 · S=332",
        "text2At": 1353.069,
        "text3": "200 sh Call · K=310 · P=₹2.6k · S=332 → ?",
        "text3At": 1355.929,
        "tone": "neutral"
      },
      {
        "t": 1372.249,
        "text": "Gross = (332 − 310) × 200 = ₹4,400",
        "tone": "teal"
      },
      {
        "t": 1377.969,
        "text": "Net = 4,400 − 2,600 = ₹1,800",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1372.249,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 1372.449,
          "k": "3"
        },
        {
          "t": 1372.828,
          "k": "3"
        },
        {
          "t": 1373.207,
          "k": "2"
        },
        {
          "t": 1373.585,
          "k": "-"
        },
        {
          "t": 1373.964,
          "k": "3"
        },
        {
          "t": 1374.343,
          "k": "1"
        },
        {
          "t": 1374.722,
          "k": "0"
        },
        {
          "t": 1375.1,
          "k": "×"
        },
        {
          "t": 1375.479,
          "k": "2"
        },
        {
          "t": 1375.858,
          "k": "0"
        },
        {
          "t": 1376.236,
          "k": "0"
        },
        {
          "t": 1376.615,
          "k": "-"
        },
        {
          "t": 1376.994,
          "k": "2"
        },
        {
          "t": 1377.373,
          "k": "6"
        },
        {
          "t": 1377.752,
          "k": "0"
        },
        {
          "t": 1378.13,
          "k": "0"
        },
        {
          "t": 1378.509,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1359.949,
      "end": 1371.949,
      "dur": 12.0,
      "pauseSign": true
    }
  }
];
