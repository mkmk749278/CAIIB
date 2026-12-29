window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[6] = [
  {
    "t0": 1402.196,
    "kind": "question",
    "heading": "Mid-Office Audit · 3 Requests",
    "question": "Farhan's desk: 3 requests",
    "question2": "How many must be stopped?",
    "question2At": 1424.8,
    "options": [
      {
        "t": 1406.976,
        "text": "1. Rebook FX hedge",
        "wrongMark": true
      },
      {
        "t": 1412.376,
        "text": "2. Loss 2 yrs ago",
        "wrongMark": true
      },
      {
        "t": 1418.316,
        "text": "3. Buy IRFs (rates up)",
        "wrongMark": true
      }
    ],
    "foots": [
      {
        "t": 1405.5,
        "text": "Check 3 requests",
        "tone": "gold"
      }
    ],
    "revealAt": 1432.056,
    "answer": "ALL 3 stopped",
    "answer2": "No rebooking",
    "answer2At": 1433.2,
    "answer3": "3-yr profit · Sell short",
    "answer3At": 1439.596,
    "answerTone": "coral",
    "hold": {
      "start": 1426.796,
      "end": 1431.796,
      "dur": 5.0
    }
  },
  {
    "t0": 1445.216,
    "kind": "calcSum",
    "heading": "Exam Q1 · Importer Futures",
    "given": {
      "t": 1453.356,
      "text": "Long 30 lots @ ₹86.25 · Spot ₹85.80 · Final ₹85.90"
    },
    "prompt": {
      "t": 1460.776,
      "until": 1477.876,
      "text": "Profit or loss, and how much? = ?"
    },
    "steps": [
      {
        "t": 1477.876,
        "text": "₹85.90 − ₹86.25 = −₹0.35 (−35p)",
        "tone": "coral"
      },
      {
        "t": 1484.136,
        "text": "−₹0.35 × $30,000 = Loss ₹10,500",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 1487.716,
      "text": "Spot ₹85.80 = Distractor",
      "tone": "gold"
    },
    "hold": {
      "start": 1463.616,
      "end": 1477.616,
      "dur": 14.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1490.076,
    "kind": "question",
    "heading": "Exam Q2 · Which Are Correct?",
    "question": "Pick the correct statements:",
    "options": [
      {
        "t": 1491.696,
        "text": "1. Interbank platform = OTC",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1498.596,
        "text": "2. MTM T+1 · Final T+2",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1504.068,
        "text": "3. Expiry = last Wednesday",
        "wrongMark": true
      }
    ],
    "revealAt": 1519.256,
    "answer": "1 and 2 are correct",
    "answer2": "Expiry = 2 working days prior",
    "answer2At": 1521.0,
    "hold": {
      "start": 1510.046,
      "end": 1519.046,
      "dur": 9.0
    }
  },
  {
    "t0": 1524.696,
    "kind": "calcSum",
    "heading": "Exam Q3 · IRF Gain",
    "given": {
      "t": 1527.796,
      "text": "₹4 cr G-secs · Short IRF @ ₹100.80",
      "text2": "₹4 cr G-secs · ₹100.80 → ₹100.30",
      "text2At": 1534.8
    },
    "prompt": {
      "t": 1537.7,
      "until": 1554.956,
      "text": "Total gain on futures = ?"
    },
    "foots": [
      {
        "t": 1539.2,
        "text": "Pause & calculate",
        "tone": "gold"
      }
    ],
    "steps": [
      {
        "t": 1554.956,
        "text": "₹4 cr ÷ ₹2 lakh = 200 lots",
        "tone": "teal"
      },
      {
        "t": 1559.916,
        "text": "₹0.50 × 2,000 × 200 = ₹2 lakh",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1542.736,
      "end": 1554.736,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1564.896,
    "kind": "question",
    "heading": "Exam Q4 · Bond Forward",
    "question": "RRB quotes T-Bill forward to retail:",
    "question2": "How many rules broken?",
    "question2At": 1573.1,
    "options": [
      {
        "t": 1566.056,
        "text": "RRB can't quote",
        "wrongMark": true
      },
      {
        "t": 1570.096,
        "text": "No T-Bills",
        "wrongMark": true
      },
      {
        "t": 1571.476,
        "text": "Non-retail only",
        "wrongMark": true
      }
    ],
    "revealAt": 1581.536,
    "answer": "ALL 3 rules broken",
    "answer2": "No RRB · Dated G-sec · Non-retail",
    "answer2At": 1582.6,
    "answerTone": "coral",
    "hold": {
      "start": 1575.286,
      "end": 1581.286,
      "dur": 6.0
    }
  },
  {
    "t0": 1590.256,
    "kind": "question",
    "heading": "Exam Q5 · Spot the False",
    "question": "Which statement is FALSE?",
    "options": [
      {
        "t": 1593.852,
        "text": "1. Retail: no exposure",
        "wrongMark": true
      },
      {
        "t": 1599.276,
        "text": "2. Non-retail: no exposure",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1602.176,
        "text": "3. Maker: no exposure",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 1616.516,
    "answer": "1 is FALSE — Retail hedges only",
    "answerTone": "coral",
    "hold": {
      "start": 1607.216,
      "end": 1616.216,
      "dur": 9.0
    }
  },
  {
    "t0": 1620.536,
    "kind": "question",
    "heading": "Explain to a Colleague",
    "question": "Summarise tonight's class in 3 points:",
    "question2": "Risk covered · Exchange safety · Bond hedge",
    "question2At": 1623.4,
    "hold": {
      "start": 1628.976,
      "end": 1634.976,
      "dur": 6.0
    }
  },
  {
    "t0": 1635.256,
    "kind": "mindMap",
    "heading": "Class Mind Map",
    "hubTitle": "Derivatives",
    "doneAt": 1652.956,
    "branches": [
      {
        "t": 1637.8,
        "label": "Market Risk",
        "body": "ALM · Clients",
        "tone": "gold"
      },
      {
        "t": 1643.496,
        "label": "OTC vs Exch",
        "body": "Custom vs CCP",
        "tone": "teal"
      },
      {
        "t": 1649.796,
        "label": "Two Clocks",
        "body": "T+1 · T+2",
        "tone": "gold"
      },
      {
        "t": 1651.816,
        "label": "Bond Hedge",
        "body": "Sell Short",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1655.016,
    "kind": "seesaw",
    "heading": "Picture to Remember",
    "tiltAt": 1655.016,
    "left": {
      "t": 1655.016,
      "label": "Rates",
      "big": "RISE ↑",
      "tone": "coral"
    },
    "right": {
      "t": 1655.016,
      "label": "Bonds",
      "big": "FALL ↓",
      "tone": "teal"
    },
    "hedge": {
      "t": 1658.056,
      "text": "Sell Interest Rate Futures Short",
      "tone": "gold"
    }
  },
  {
    "t0": 1660.276,
    "kind": "cards",
    "heading": "Practice Sum · Next Class",
    "cards": [
      {
        "t": 1660.276,
        "label": "Short 20 Lots",
        "big": "₹84.80",
        "sub": "$20,000 USD-INR",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1668.0,
        "label": "Day 1 Close",
        "big": "₹84.95",
        "sub": "Credit or debit? ₹?",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1672.1,
        "text": "Credit or debit? How many ₹?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1677.516,
    "kind": "safeEnd",
    "title": "Next Class",
    "body": "FRAs & Interest Rate Swaps",
    "body2": "Locking Rates Over-the-Counter",
    "body2At": 1681.5,
    "tone": "teal"
  },
  {
    "t0": 1686.876,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1694.396,
    "tone": "gold"
  }
];
