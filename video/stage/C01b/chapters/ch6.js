window.C01b_CHAPTERS = window.C01b_CHAPTERS || {};
window.C01b_CHAPTERS[6] = [
  {
    "t0": 1489.158,
    "kind": "calcSum",
    "heading": "Mixed Check 1 · 5% Broker Cap",
    "given": {
      "t": 1489.158,
      "text": "Two Mixed Checks",
      "text2": "Brokered ₹1,000 cr · Direct ₹500 cr",
      "text2At": 1491.858
    },
    "prompt": {
      "t": 1500.278,
      "until": 1513.338,
      "text": "5% single-broker cap?"
    },
    "steps": [
      {
        "t": 1513.338,
        "text": "5% × 1,000 = ₹50 cr (Excl. direct)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1513.338,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1513.338,
          "k": "1"
        },
        {
          "t": 1514.055,
          "k": "0"
        },
        {
          "t": 1514.771,
          "k": "0"
        },
        {
          "t": 1515.488,
          "k": "0"
        },
        {
          "t": 1516.205,
          "k": "×"
        },
        {
          "t": 1516.921,
          "k": "0"
        },
        {
          "t": 1517.638,
          "k": "."
        },
        {
          "t": 1518.355,
          "k": "0"
        },
        {
          "t": 1519.071,
          "k": "5"
        },
        {
          "t": 1519.788,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1503.068,
      "end": 1513.068,
      "dur": 10.0
    }
  },
  {
    "t0": 1523.618,
    "kind": "question",
    "heading": "Mixed Check 2 · Dealer Leave Breach",
    "question": "Dealer skips leave for 2 years. Which breach?",
    "question2": "Which control rule was broken?",
    "question2At": 1527.718,
    "options": [
      {
        "t": 1523.618,
        "text": "Voice-recording rule",
        "correct": false
      },
      {
        "t": 1527.718,
        "text": "Yearly leave rule",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1534.618,
    "answer": "Mandatory ≥ 2-Week Continuous Leave",
    "answerTone": "gold",
    "hold": {
      "start": 1530.328,
      "end": 1534.328,
      "dur": 4.0
    }
  },
  {
    "t0": 1545.578,
    "kind": "cards",
    "heading": "Exam Drill · 5 Recent-Pattern Questions",
    "cards": [
      {
        "t": 1545.578,
        "label": "Next Up",
        "big": "5 Questions",
        "sub": "Statements · NOT · Numerical",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1553.018,
    "kind": "question",
    "heading": "Exam Drill · Q1",
    "question": "Three office statements:",
    "question2": "Which statements are correct?",
    "question2At": 1570.758,
    "options": [
      {
        "t": 1553.178,
        "text": "1. Front executes within limits",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1559.578,
        "text": "2. Mid monitors risk & stop-loss",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1564.838,
        "text": "3. Back confirms & reconciles",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 1577.698,
    "answer": "All Three Are Correct",
    "answer2": "Clean 3-Office Split",
    "answer2At": 1579.098,
    "answerTone": "teal",
    "hold": {
      "start": 1572.348,
      "end": 1577.348,
      "dur": 5.0
    }
  },
  {
    "t0": 1586.798,
    "kind": "question",
    "heading": "Exam Drill · Q2",
    "question": "Who generally heads the Front Office?",
    "options": [
      {
        "t": 1586.798,
        "text": "Chief Dealer",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1590.658,
        "text": "Chief Risk Officer",
        "correct": false
      }
    ],
    "revealAt": 1596.278,
    "answer": "The Chief Dealer",
    "answerTone": "gold",
    "hold": {
      "start": 1592.038,
      "end": 1596.038,
      "dur": 4.0
    }
  },
  {
    "t0": 1601.438,
    "kind": "question",
    "heading": "Exam Drill · Q3 (NOT Mid Office)",
    "question": "NOT Mid Office's job?",
    "question2": "Which is NOT its job?",
    "question2At": 1618.278,
    "options": [
      {
        "t": 1606.578,
        "text": "A. Stop-loss",
        "correct": false
      },
      {
        "t": 1608.678,
        "text": "B. Compliance",
        "correct": false
      },
      {
        "t": 1611.518,
        "text": "C. Confirm deals",
        "correct": true,
        "revealTone": "rose"
      },
      {
        "t": 1614.858,
        "text": "D. MIS to ALCO",
        "correct": false
      }
    ],
    "revealAt": 1624.738,
    "answer": "Option C (Back Office)",
    "answerTone": "rose",
    "hold": {
      "start": 1619.508,
      "end": 1624.508,
      "dur": 5.0
    }
  },
  {
    "t0": 1632.458,
    "kind": "calcSum",
    "heading": "Exam Drill · Q4 (Typed Numerical)",
    "given": {
      "t": 1632.458,
      "text": "Q4 · Typed Numerical",
      "text2": "Total capital ₹1,200 crore",
      "text2At": 1635.298
    },
    "prompt": {
      "t": 1649.618,
      "until": 1669.308,
      "text": "Net position? Highest limit?"
    },
    "steps": [
      {
        "t": 1669.308,
        "text": "Longs 140 · Shorts 175 → NOP ₹175 cr",
        "tone": "gold"
      },
      {
        "t": 1680.158,
        "text": "Max Limit = 25% × 1,200 = ₹300 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1669.308,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1672.838,
          "k": "1"
        },
        {
          "t": 1674.033,
          "k": "1"
        },
        {
          "t": 1675.228,
          "k": "0"
        },
        {
          "t": 1676.423,
          "k": "+"
        },
        {
          "t": 1677.618,
          "k": "6"
        },
        {
          "t": 1678.813,
          "k": "5"
        },
        {
          "t": 1680.008,
          "k": "="
        },
        {
          "t": 1680.708,
          "k": "C"
        },
        {
          "t": 1681.033,
          "k": "1"
        },
        {
          "t": 1681.358,
          "k": "2"
        },
        {
          "t": 1681.683,
          "k": "0"
        },
        {
          "t": 1682.008,
          "k": "0"
        },
        {
          "t": 1682.333,
          "k": "×"
        },
        {
          "t": 1682.658,
          "k": "0"
        },
        {
          "t": 1682.983,
          "k": "."
        },
        {
          "t": 1683.308,
          "k": "2"
        },
        {
          "t": 1683.633,
          "k": "5"
        },
        {
          "t": 1683.958,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1654.093,
      "end": 1669.093,
      "dur": 15.0
    },
    "facts": [
      {
        "t": 1639.4,
        "text": "Long: dollars ₹95 cr · francs ₹45 cr"
      },
      {
        "t": 1644.5,
        "text": "Short: euros ₹110 cr · yen ₹65 cr"
      }
    ]
  },
  {
    "t0": 1684.958,
    "kind": "question",
    "heading": "Exam Drill · Q5 (NOT True)",
    "question": "Pick the statement that is NOT true:",
    "question2": "Which option is false?",
    "question2At": 1705.358,
    "options": [
      {
        "t": 1688.518,
        "text": "A. PvP cuts Herstatt",
        "correct": false
      },
      {
        "t": 1691.858,
        "text": "B. ISDA cuts legal",
        "correct": false
      },
      {
        "t": 1695.678,
        "text": "C. LRS margin banned",
        "correct": false
      },
      {
        "t": 1701.198,
        "text": "D. Settle = replace cost",
        "correct": true,
        "revealTone": "rose"
      }
    ],
    "revealAt": 1712.598,
    "answer": "Option D (Settlement = Full Principal)",
    "answerTone": "rose",
    "hold": {
      "start": 1706.428,
      "end": 1712.428,
      "dur": 6.0
    }
  },
  {
    "t0": 1720.358,
    "kind": "question",
    "heading": "Active Recall · 4 Parts",
    "question": "Four parts went on the board tonight.",
    "question2": "Say all four out loud!",
    "question2At": 1722.418,
    "options": [
      {
        "t": 1720.358,
        "text": "Parts one and two?",
        "correct": false
      },
      {
        "t": 1722.418,
        "text": "Parts three and four?",
        "correct": false
      }
    ],
    "hold": {
      "start": 1724.598,
      "end": 1730.598,
      "dur": 6.0
    }
  },
  {
    "t0": 1730.598,
    "kind": "mindMap",
    "heading": "Class Mind Map · Treasury & Forex",
    "hubTitle": "Treasury",
    "doneAt": 1754.798,
    "branches": [
      {
        "t": 1730.598,
        "label": "Organisation",
        "body": "AS-17 · HO / Branch",
        "body2": "VaR in Module B",
        "body2At": 1735.318,
        "tone": "teal"
      },
      {
        "t": 1740.178,
        "label": "3 Offices",
        "body": "Front, mid, back",
        "tone": "gold"
      },
      {
        "t": 1747.678,
        "label": "Positions",
        "body": "Higher side counts",
        "tone": "gold"
      },
      {
        "t": 1754.798,
        "label": "Limits",
        "body": "Day > Overnight",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 1757.898,
    "kind": "cards",
    "heading": "Key Numbers · Lock Before Exam",
    "cards": [
      {
        "t": 1757.898,
        "label": "Board Caps",
        "big": "25% · 6×",
        "sub": "NOOPL · AGL",
        "tone": "gold"
      },
      {
        "t": 1767.118,
        "label": "NOP INR",
        "big": "$100M",
        "sub": "Day-end cap",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1772.018,
        "label": "Nostro",
        "big": ">2 yr Prov",
        "sub": "Full provision",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1775.958,
    "kind": "cards",
    "heading": "Key Risk Controls · Lock Before Exam",
    "cards": [
      {
        "t": 1775.958,
        "label": "Herstatt",
        "big": "PvP",
        "sub": "Eliminates principal",
        "tone": "teal"
      },
      {
        "t": 1780.538,
        "label": "Legal",
        "big": "ISDA·IFEMA",
        "sub": "Master contracts",
        "tone": "gold"
      },
      {
        "t": 1783.558,
        "label": "Alert List",
        "big": "Not Proof",
        "sub": "Verify RBI list",
        "tone": "rose",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1787.518,
    "kind": "cards",
    "heading": "Practice Sum · Multi-Currency Open Position",
    "cards": [
      {
        "t": 1787.518,
        "label": "USD @ ₹85",
        "big": "+12 +18 −22",
        "sub": "Find net USD",
        "tone": "gold"
      },
      {
        "t": 1801.218,
        "label": "EUR & GBP",
        "big": "−4M € · −3M £",
        "sub": "₹92 · ₹108 → Cr",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1812.018,
    "kind": "safeEnd",
    "title": "Next Class Thought",
    "body": "4 PM overnight rupee cash — which instruments?",
    "tone": "gold"
  },
  {
    "t0": 1825.618,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1830.178,
    "tone": "gold"
  }
];
