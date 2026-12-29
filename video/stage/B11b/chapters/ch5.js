window.B11b_CHAPTERS = window.B11b_CHAPTERS || {};
window.B11b_CHAPTERS[5] = [
  {
    "t0": 1202.917,
    "kind": "calcSum",
    "heading": "Warm-Up · SME Term Loans MRR",
    "given": {
      "t": 1206.937,
      "text": "₹300 cr · 30-month SME term loans"
    },
    "prompt": {
      "t": 1210.917,
      "until": 1217.957,
      "text": "Minimum MRR = ?"
    },
    "steps": [
      {
        "t": 1221.417,
        "text": "30 months > 24 months -> 10%",
        "tone": "teal"
      },
      {
        "t": 1222.537,
        "text": "₹300 cr × 10% = ₹30 cr",
        "tone": "gold"
      }
    ],
    "hold": [
      {
        "start": 1211.727,
        "end": 1217.727,
        "dur": 6.0
      },
      {
        "start": 1223.526,
        "end": 1227.526,
        "dur": 4.0
      }
    ]
  },
  {
    "t0": 1227.526,
    "kind": "calcSum",
    "heading": "Exam Q1 · NBFC RMBS (No Options)",
    "given": {
      "t": 1233.457,
      "text": "NBFC · ₹740 cr · 25-year housing RMBS"
    },
    "prompt": {
      "t": 1240.937,
      "until": 1251.342,
      "text": "Exact minimum MRR (₹ cr) = ?"
    },
    "steps": [
      {
        "t": 1254.717,
        "text": "RMBS = 5% (same RBI slab for NBFCs)",
        "tone": "teal"
      },
      {
        "t": 1251.342,
        "text": "₹740 cr × 5% = ₹37 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1243.342,
      "end": 1251.342,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1266.397,
    "kind": "calcSum",
    "heading": "Exam Q2 · Two-Pool MRR (No Options)",
    "given": {
      "t": 1266.537,
      "text": "₹280 cr (36m bullet-P) + ₹360 cr (15m 2W)"
    },
    "prompt": {
      "t": 1279.217,
      "until": 1297.56,
      "text": "Total minimum MRR (₹ cr) = ?"
    },
    "steps": [
      {
        "t": 1301.777,
        "text": "Bullet-P: 10% × 280 = ₹28 cr",
        "tone": "teal"
      },
      {
        "t": 1305.897,
        "text": "15-month: 5% × 360 = ₹18 cr",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 1297.56,
      "text": "Total MRR = 28 + 18 = ₹46 cr",
      "tone": "gold"
    },
    "hold": {
      "start": 1281.56,
      "end": 1297.56,
      "dur": 16.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1309.377,
    "kind": "question",
    "heading": "Exam Q3 · Three Statements",
    "question": "Three brief statements:",
    "questionAt": 1309.377,
    "question2": "Which statements are right?",
    "question2At": 1327.377,
    "options": [
      {
        "t": 1312.057,
        "text": "1 · CDS keeps bond on books",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1317.497,
        "text": "2 · TRS moves credit + market",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1322.577,
        "text": "3 · CDS passes coupon gains",
        "correct": false
      }
    ],
    "revealAt": 1341.417,
    "answer": "Statements 1 and 2 only",
    "hold": {
      "start": 1328.907,
      "end": 1340.907,
      "dur": 12.0
    }
  },
  {
    "t0": 1353.537,
    "kind": "question",
    "heading": "Exam Q4 · Hedging-Only Buyer",
    "question": "Who may buy CDS ONLY to hedge?",
    "questionAt": 1353.537,
    "options": [
      {
        "t": 1359.657,
        "text": "Retail resident company",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1361.417,
        "text": "Insurer",
        "correct": false
      },
      {
        "t": 1362.437,
        "text": "Mutual fund",
        "correct": false
      },
      {
        "t": 1363.777,
        "text": "Standalone primary dealer",
        "correct": false
      }
    ],
    "revealAt": 1371.697,
    "answer": "Retail resident company",
    "hold": {
      "start": 1365.327,
      "end": 1371.327,
      "dur": 6.0
    }
  },
  {
    "t0": 1379.657,
    "kind": "question",
    "heading": "Exam Q5 · Spread Widening",
    "question": "Spread widens sharply, NO default. Who pays?",
    "questionAt": 1379.657,
    "options": [
      {
        "t": 1388.397,
        "text": "CDS",
        "correct": false
      },
      {
        "t": 1382.077,
        "text": "Credit Spread Option",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1394.977,
    "answer": "Credit Spread Option",
    "hold": {
      "start": 1390.627,
      "end": 1394.627,
      "dur": 4.0
    }
  },
  {
    "t0": 1402.177,
    "kind": "question",
    "heading": "Exam Q6 · Non-Retail Threshold",
    "question": "Resident co (₹600 cr NW) buys CDS without bond?",
    "questionAt": 1402.177,
    "options": [
      {
        "t": 1407.677,
        "text": "Yes — allowed",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1410.517,
        "text": "No — barred",
        "correct": false
      }
    ],
    "revealAt": 1415.175,
    "answer": "Yes — Non-retail (> ₹500 cr NW)",
    "hold": {
      "start": 1411.175,
      "end": 1415.175,
      "dur": 4.0
    }
  },
  {
    "t0": 1424.575,
    "kind": "question",
    "heading": "Exam Q7 · Spot the False Statement",
    "question": "Spot the ONE false statement:",
    "questionAt": 1424.575,
    "options": [
      {
        "t": 1428.399,
        "text": "1 · Re-securitisation barred",
        "correct": false
      },
      {
        "t": 1432.055,
        "text": "2 · Cash-credit securitised",
        "correct": true,
        "revealTone": "coral"
      },
      {
        "t": 1435.895,
        "text": "3 · RMBS = 5% MRR",
        "correct": false
      }
    ],
    "revealAt": 1452.295,
    "answer": "2 is false (revolving barred)",
    "hold": {
      "start": 1441.665,
      "end": 1451.665,
      "dur": 10.0
    }
  }
];
