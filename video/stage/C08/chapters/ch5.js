window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[5] = [
  {
    "t0": 1129.862,
    "kind": "cards",
    "heading": "RBI Rule 1 · FX Hedge Limits",
    "cards": [
      {
        "t": 1155.702,
        "label": "No-Doc Cap",
        "big": "$5M",
        "sub": "Oct 2026 rule",
        "sub2": "Banks + Exch each",
        "sub2At": 1162.1,
        "sub3": "$100M cap gone",
        "sub3At": 1172.8,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1174.462,
        "label": "Cancelled",
        "big": "No Rebook",
        "sub": "Stops speculation",
        "sub2": "Rollover only",
        "sub2At": 1184.5,
        "sub3": "Net OTC / Exch",
        "sub3At": 1191.9,
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1133.2,
        "text": "4 client questions",
        "tone": "teal"
      },
      {
        "t": 1140.2,
        "text": "Exam follows active rules",
        "tone": "gold"
      },
      {
        "t": 1146.6,
        "text": "Show invoice upfront?",
        "tone": "teal"
      },
      {
        "t": 1170.7,
        "text": "Old $100M cap removed",
        "tone": "coral"
      },
      {
        "t": 1180.0,
        "text": "No repeat speculation",
        "tone": "coral"
      },
      {
        "t": 1192.0,
        "text": "Desk netting allowed",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1201.402,
    "kind": "list",
    "heading": "RBI Rule 2 · Exchange Member",
    "cols": 2,
    "items": [
      {
        "t": 1212.862,
        "text": "1. Net worth ≥ ₹500 cr",
        "tone": "gold"
      },
      {
        "t": 1214.822,
        "text": "2. Net NPA ≤ 3%",
        "tone": "teal"
      },
      {
        "t": 1221.862,
        "text": "3. Profit: last 3 years",
        "tone": "gold"
      },
      {
        "t": 1225.742,
        "text": "4. Min Capital + CCB",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1203.3,
        "text": "Can South Bank join exchange?",
        "tone": "teal"
      },
      {
        "t": 1208.6,
        "text": "AD Cat-I needs 4 tests:",
        "tone": "gold"
      },
      {
        "t": 1234.682,
        "text": "Old 10% CAR rule updated",
        "tone": "gold"
      },
      {
        "t": 1241.156,
        "text": "Miss any one → Client only",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1245.656,
    "kind": "cards",
    "heading": "RBI Rule 3 · FPIs in IRFs",
    "cards": [
      {
        "t": 1267.036,
        "label": "Net Long Cap",
        "big": "₹5,000 cr",
        "sub": "All FPIs combined",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1268.796,
        "label": "Short Limit",
        "big": "Covered",
        "sub": "Bonds + long IRFs",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1247.5,
        "text": "Foreign funds in IRFs?",
        "tone": "teal"
      },
      {
        "t": 1254.0,
        "text": "FPIs = Foreign funds",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1275.076,
    "kind": "question",
    "heading": "RBI Rule 4 · Derivative NPA",
    "question": "Forward due unpaid. NPA after how long?",
    "question2": "Client misses forward due. When is it NPA?",
    "question2At": 1278.9,
    "options": [
      {
        "t": 1282.916,
        "text": "60 days",
        "correct": false
      },
      {
        "t": 1284.696,
        "text": "90 days",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 1290.916,
    "answer": "90 days from due date",
    "answer2": "60 days not enough · 90 = NPA",
    "answer2At": 1294.8,
    "answer3": "Borrower-wise: loans turn NPA too",
    "answer3At": 1299.016,
    "answer4": "Bank classifies borrower, not 1 deal",
    "answer4At": 1307.2,
    "hold": {
      "start": 1285.636,
      "end": 1290.636,
      "dur": 5.0
    }
  },
  {
    "t0": 1310.736,
    "kind": "calcSum",
    "heading": "Guided Case · Step 1",
    "given": {
      "t": 1318.396,
      "text": "Export $75,000",
      "text2": "Export $75,000 · Spot ₹85.40 · Short ₹86.10",
      "text2At": 1321.6
    },
    "prompt": {
      "t": 1327.936,
      "until": 1336.061,
      "text": "How many lots, and why sell? = ?"
    },
    "steps": [
      {
        "t": 1336.061,
        "text": "75 lots ($1,000 each)",
        "text2": "75 lots · Exporter sells to hedge $ drop",
        "text2At": 1339.7,
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1324.2,
        "text": "Sells month-end futures @ ₹86.10",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1330.876,
      "end": 1335.876,
      "dur": 5.0
    }
  },
  {
    "t0": 1344.856,
    "kind": "calcSum",
    "heading": "Guided Case · Step 2",
    "given": {
      "t": 1344.856,
      "text": "Short 75 lots @ ₹86.10 · Spot ₹85.40 · FBIL ₹85.62"
    },
    "prompt": {
      "t": 1353.076,
      "until": 1369.896,
      "text": "Receive or pay, and how much? = ?"
    },
    "steps": [
      {
        "t": 1369.896,
        "text": "Receives: (₹86.10 − ₹85.62) = 48p",
        "tone": "teal"
      },
      {
        "t": 1376.336,
        "text": "₹0.48 × $75,000 = +₹36,000",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1380.996,
      "text": "Spot ₹85.40 plays NO part",
      "tone": "coral"
    },
    "hold": {
      "start": 1355.616,
      "end": 1369.616,
      "dur": 14.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1383.476,
    "kind": "question",
    "heading": "Guided Case · Step 3",
    "question": "Export $ fetch less than ₹86.10. Did hedge work?",
    "options": [
      {
        "t": 1388.416,
        "text": "Yes — ₹36,000 offsets drop",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1388.656,
        "text": "No — exporter lost money",
        "correct": false
      }
    ],
    "revealAt": 1393.696,
    "answer": "Yes — net stays near ₹86.10",
    "hold": {
      "start": 1389.516,
      "end": 1393.516,
      "dur": 4.0
    }
  }
];
