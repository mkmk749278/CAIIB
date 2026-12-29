window.B08_CHAPTERS = window.B08_CHAPTERS || {};
window.B08_CHAPTERS[4] = [
  {
    "t0": 1376.474,
    "kind": "cards",
    "heading": "The Second Capital Ruler",
    "cards": [
      {
        "t": 1376.474,
        "label": "Final Line on Sheet",
        "big": "Leverage Ratio",
        "sub": "Tier 1 ÷ Exposure",
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 1383.144,
      "end": 1387.144,
      "dur": 4
    }
  },
  {
    "t0": 1387.434,
    "kind": "question",
    "heading": "Godavari Bank · Leverage Ratio",
    "question": "Tier 1 ₹1,275 cr · Exposure ₹34,000 cr",
    "question2": "What is Godavari's Leverage Ratio?",
    "question2At": 1397.754,
    "options": [],
    "revealAt": 1407.714,
    "answer": "3.75% (1,275 ÷ 34,000)",
    "answerTone": "teal",
    "hold": {
      "start": 1399.454,
      "end": 1407.454,
      "dur": 8
    },
    "subPrompt": {
      "t": 1397.754,
      "text": "Tier 1 ₹1,275 cr · Exposure ₹34,000 cr"
    }
  },
  {
    "t0": 1416.074,
    "kind": "cards",
    "heading": "Leverage Floor by Bank Type",
    "cards": [
      {
        "t": 1416.074,
        "label": "Non-D-SIB",
        "big": "3.5% ✓",
        "sub": "3.75% passes",
        "tone": "teal"
      },
      {
        "t": 1426.594,
        "label": "D-SIB Floor",
        "big": "4.0% ✗",
        "sub": "3.75% fails",
        "sub2": "Watch negative wording",
        "sub2At": 1431.654,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1439.794,
    "kind": "question",
    "heading": "Reverse Leverage · Max Exposure",
    "question": "Run leverage in reverse.",
    "question2": "D-SIB (4% floor) · Tier 1 ₹1,275 cr → Max exposure?",
    "question2At": 1442.454,
    "options": [],
    "revealAt": 1460.419,
    "answer": "₹31,875 crore (1,275 ÷ 0.04)",
    "answer2": "₹34,000 cr is > ₹2,000 cr over limit",
    "answer2At": 1468.274,
    "answerTone": "coral",
    "hold": {
      "start": 1452.144,
      "end": 1460.144,
      "dur": 8
    }
  },
  {
    "t0": 1475.054,
    "kind": "calcSum",
    "heading": "Reverse Leverage · Tier 1 Shortfall",
    "steps": [
      {
        "t": 1475.054,
        "text": "4% × 34,000 = ₹1,360 cr Tier 1",
        "tone": "teal"
      },
      {
        "t": 1486.474,
        "text": "1,360 − 1,275 = ₹85 cr short",
        "tone": "coral",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1475.054,
      "presses": [
        {
          "t": 1475.054,
          "k": "3"
        },
        {
          "t": 1476.252,
          "k": "4"
        },
        {
          "t": 1477.45,
          "k": "0"
        },
        {
          "t": 1478.648,
          "k": "0"
        },
        {
          "t": 1479.846,
          "k": "0"
        },
        {
          "t": 1481.044,
          "k": "×"
        },
        {
          "t": 1482.242,
          "k": "0"
        },
        {
          "t": 1483.44,
          "k": "."
        },
        {
          "t": 1484.638,
          "k": "0"
        },
        {
          "t": 1485.836,
          "k": "4"
        },
        {
          "t": 1487.034,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1488.594,
    "kind": "cards",
    "heading": "Two Leverage Traps · Both Rulers",
    "cards": [
      {
        "t": 1488.594,
        "label": "Formula Traps",
        "big": "T1 ÷ Exposure",
        "sub": "Never Total · Never RWA",
        "sub2": "÷ 12,500 = 10.2% T1 ratio",
        "sub2At": 1500.654,
        "tone": "coral"
      },
      {
        "t": 1508.054,
        "label": "Why Two Rulers",
        "big": "No Weights",
        "sub": "Every ₹ counts equally",
        "sub2": "12.4% CRAR can fail 4%",
        "sub2At": 1519.654,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1524.994,
    "kind": "question",
    "heading": "CRAR's Second Blind Spot · Pillar 1",
    "question": "Pillar 1 counts only 3 specified risks — which 3?",
    "options": [],
    "revealAt": 1536.094,
    "answer": "Credit · Market · Operational Risk",
    "answerTone": "teal",
    "hold": {
      "start": 1531.874,
      "end": 1535.874,
      "dur": 4
    }
  },
  {
    "t0": 1542.674,
    "kind": "list",
    "heading": "Pillar 2 · Risks Outside Pillar 1",
    "items": [
      {
        "t": 1550.054,
        "label": "IRRBB",
        "body": "Rate risk in banking book",
        "tone": "gold"
      },
      {
        "t": 1552.634,
        "label": "Concentration",
        "body": "Credit conc & liquidity",
        "tone": "teal"
      },
      {
        "t": 1555.414,
        "label": "Settlement",
        "body": "Settlement · rep · strategic",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1559.754,
    "kind": "trap",
    "heading": "Exam Distractor · Settlement Risk",
    "myth": {
      "t": 1559.754,
      "strikeAt": 1570.554,
      "label": "Common Trap",
      "body": "Pillar 1 risk? (5-day failed trade charge)"
    },
    "truth": {
      "t": 1570.554,
      "label": "RBI Pillar 2 List",
      "big": "Pillar 2 Risk",
      "sub": "Not one of the 3 Pillar 1 risks"
    }
  },
  {
    "t0": 1577.274,
    "kind": "question",
    "heading": "Exam Drill 1 · NOT in Pillar 1",
    "question": "Strategic · Operational · Settlement · Market",
    "question2": "Which 2 are NOT captured by Pillar 1?",
    "question2At": 1584.174,
    "options": [
      {
        "t": 1580.114,
        "text": "Strategic & Settlement",
        "correct": true,
        "revealTone": "coral"
      },
      {
        "t": 1582.734,
        "text": "Operational & Market",
        "correct": false
      }
    ],
    "revealAt": 1592.794,
    "answer": "Strategic & Settlement (Pillar 2)",
    "answerTone": "coral",
    "hold": {
      "start": 1587.554,
      "end": 1592.554,
      "dur": 5
    }
  },
  {
    "t0": 1599.474,
    "kind": "question",
    "heading": "Exam Drill 2 · Well Captured in P1",
    "question": "Settlement · Credit · Operational · Systemic — which 2 IN Pillar 1?",
    "options": [
      {
        "t": 1603.014,
        "text": "Credit & Operational",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1604.794,
        "text": "Settlement & Systemic",
        "correct": false
      }
    ],
    "revealAt": 1613.934,
    "answer": "Credit & Operational",
    "answer2": "Dec 2025 asked both ways",
    "answer2At": 1616.594,
    "answerTone": "teal",
    "hold": {
      "start": 1608.654,
      "end": 1613.654,
      "dur": 5
    }
  },
  {
    "t0": 1622.554,
    "kind": "cards",
    "heading": "Read Polarity Twice",
    "cards": [
      {
        "t": 1622.554,
        "label": "Polarity Alert",
        "big": "Captured vs Not",
        "sub": "Settlement is distractor both ways",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1632.194,
    "kind": "question",
    "heading": "Final Check Before Exam Round",
    "question": "Leverage ratio: what sits on top and what sits below?",
    "options": [],
    "revealAt": 1643.234,
    "answer": "Tier 1 ÷ Unweighted Exposure",
    "answer2": "4% D-SIB · 3.5% others",
    "answer2At": 1646.534,
    "answerTone": "teal",
    "hold": {
      "start": 1638.914,
      "end": 1642.914,
      "dur": 4
    }
  },
  {
    "t0": 1649.794,
    "kind": "cards",
    "heading": "Pillar 1 vs Pillar 2",
    "cards": [
      {
        "t": 1649.794,
        "label": "Pillar 1 (3 Only)",
        "big": "C · M · O",
        "sub": "Credit · Market · Op",
        "tone": "teal"
      },
      {
        "t": 1656.474,
        "label": "Pillar 2",
        "big": "All Others",
        "sub": "Settlement & strategic",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1659.024,
      "end": 1660.024,
      "dur": 1
    }
  }
];
