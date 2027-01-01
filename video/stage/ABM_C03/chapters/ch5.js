window.ABM_C03_CHAPTERS = window.ABM_C03_CHAPTERS || {};
window.ABM_C03_CHAPTERS[5] = [
  {
    "t0": 1149.216,
    "kind": "cards",
    "heading": "Quarterly Check & PSLCs",
    "cards": [
      {
        "t": 1158.956,
        "label": "RBI Review",
        "big": "4-Qtr Avg",
        "sub": "Simple average of 4 Qtrs",
        "sub2": "Checked every quarter",
        "sub2At": 1162.356,
        "sub3": "March alone cannot save",
        "sub3At": 1168.356,
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1170.916,
        "label": "PSLC Market",
        "big": "₹25 Lakh",
        "sub": "Can't wait for March",
        "sub2": "Market tool: PSLC",
        "sub2At": 1173.756,
        "sub3": "Traded on e-Kuber",
        "sub3At": 1181.576,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1193.196,
    "kind": "cards",
    "heading": "Four Types of PSLCs",
    "cards": [
      {
        "t": 1193.196,
        "label": "4 Certificates",
        "body": "Agri · SMF · Micro · General",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1205.056,
        "label": "PSLC-SMF Power",
        "big": "5 Heads",
        "sub": "SMF · Weaker · NCF · Agri · PSL",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1218.436,
    "kind": "question",
    "heading": "PSLC · Risk & Expiry",
    "question": "Buying a PSLC: do loans or risk move?",
    "options": [
      {
        "t": 1228.756,
        "text": "Yes — risk moves",
        "correct": false
      },
      {
        "t": 1229.356,
        "text": "No — seller keeps risk",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1235.496,
    "answer": "No!",
    "answer2": "Only PSL obligation moves",
    "answer2At": 1236.396,
    "answer3": "Zero transfer of assets or credit risk",
    "answer3At": 1240.896,
    "answer4": "Buyer: expense · Seller: misc income",
    "answer4At": 1247.336,
    "answerTone": "gold",
    "hold": {
      "start": 1230.226,
      "end": 1235.226,
      "dur": 5.0
    }
  },
  {
    "t0": 1254.356,
    "kind": "cards",
    "heading": "PSLC Expiry Date",
    "cards": [
      {
        "t": 1254.356,
        "label": "When Does It Expire?",
        "big": "31 March",
        "sub": "Of that financial year",
        "sub2": "Bought July or 30 March → 31 Mar",
        "sub2At": 1257.736,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1266.216,
    "kind": "cards",
    "heading": "Year-End Shortfall · RIDF",
    "cards": [
      {
        "t": 1269.396,
        "label": "Forced Funds",
        "big": "RIDF",
        "sub": "RBI allocates shortfall",
        "sub2": "NABARD · NHB · SIDBI · MUDRA",
        "sub2At": 1281.016,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1290.764,
        "label": "Why Dreaded?",
        "big": "< Bank Rate",
        "sub": "Forced deposit penalty",
        "sub2": "Deeper miss = harsher cut",
        "sub2At": 1295.104,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1305.344,
    "kind": "cards",
    "heading": "RIDF Interest Slabs",
    "cards": [
      {
        "t": 1305.344,
        "label": "< 5 pp Short",
        "big": "BR − 2%",
        "sub": "Overall miss",
        "sub2": "Sub-target only miss too",
        "sub2At": 1340.984,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1313.884,
        "label": "5 to < 10 pp",
        "big": "BR − 3%",
        "sub": "Harsher cut",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1324.584,
        "label": "≥ 10 pp",
        "big": "BR − 4%",
        "sub": "Deepest cut",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foot": {
      "t": 1332.484,
      "text": "Missed only a sub-target?",
      "text2": "Sub-target miss → BR − 2%",
      "text2At": 1340.984,
      "tone": "gold"
    }
  },
  {
    "t0": 1344.844,
    "kind": "calcSum",
    "heading": "Your Turn · RIDF Cost",
    "given": {
      "t": 1344.844,
      "text": "Base ₹10,000 cr · 36% vs 40%",
      "text2": "Base ₹10,000 cr · 36% · BR 6.5% · Yield 9.5%",
      "text2At": 1358.264
    },
    "prompt": {
      "t": 1365.964,
      "text": "RIDF rate & interest lost?",
      "until": 1401.654
    },
    "steps": [
      {
        "t": 1401.654,
        "text": "Walk it together",
        "text2": "40% − 36% = 4 pp shortfall",
        "text2At": 1403.224,
        "text3": "4% × 10,000 = ₹400 cr",
        "text3At": 1408.164,
        "tone": "neutral"
      },
      {
        "t": 1412.384,
        "text": "RIDF: 6.5% − 2% = 4.5%",
        "tone": "teal"
      },
      {
        "t": 1422.784,
        "text": "4.5% × 400 = ₹18 cr (RIDF)",
        "text2": "Normal 9.5% × 400 = ₹38 cr",
        "text2At": 1428.964,
        "text3": "Loss: 38 − 18 = ₹20 cr",
        "text3At": 1434.304,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1412.384,
      "presses": [
        {
          "t": 1412.384,
          "k": "6"
        },
        {
          "t": 1413.855,
          "k": "."
        },
        {
          "t": 1415.326,
          "k": "5"
        },
        {
          "t": 1416.796,
          "k": "−"
        },
        {
          "t": 1418.267,
          "k": "2"
        },
        {
          "t": 1419.738,
          "k": "="
        },
        {
          "t": 1442.864,
          "k": "C"
        },
        {
          "t": 1443.237,
          "k": "4"
        },
        {
          "t": 1443.611,
          "k": "0"
        },
        {
          "t": 1443.984,
          "k": "0"
        },
        {
          "t": 1444.357,
          "k": "×"
        },
        {
          "t": 1444.731,
          "k": "0"
        },
        {
          "t": 1445.104,
          "k": "."
        },
        {
          "t": 1445.477,
          "k": "0"
        },
        {
          "t": 1445.851,
          "k": "5"
        },
        {
          "t": 1446.224,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 1441.764,
      "text": "Check: 5% gap × ₹400 cr = ₹20 cr",
      "tone": "gold"
    },
    "hold": {
      "start": 1376.364,
      "end": 1401.364,
      "dur": 25.0,
      "pauseSign": true
    }
  }
];
