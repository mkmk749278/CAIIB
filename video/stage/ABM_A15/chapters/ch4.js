window.ABM_A15_CHAPTERS = window.ABM_A15_CHAPTERS || {};
window.ABM_A15_CHAPTERS[4] = [
  {
    "t0": 1435,
    "kind": "question",
    "heading": "Rapid Round · Q1 Spot False Statement",
    "question": "Three quick exam-style questions:",
    "question2": "Which CLT statement is INCORRECT?",
    "question2At": 1439.36,
    "question3": "A: Applies when n ≥ 50",
    "question3At": 1445.62,
    "question4": "B: Unknown shape OK · C: Normal as n grows",
    "question4At": 1452.68,
    "revealAt": 1476.26,
    "answer": "Statement A is INCORRECT",
    "answerTone": "coral",
    "hold": {
      "start": 1465.16,
      "end": 1476.26,
      "dur": 11.1
    },
    "aCues": [
      {
        "t": 1478.22,
        "text": "CLT threshold is 30, not 50"
      },
      {
        "t": 1484.9,
        "text": "Statements B and C are both true"
      }
    ]
  },
  {
    "t0": 1488.1,
    "kind": "calcSum",
    "heading": "Rapid Round · Q2 Compute FPC",
    "given": {
      "t": 1488.1,
      "text": "N = 6,250 · n = 900 without replacement"
    },
    "prompt": {
      "t": 1497.78,
      "text": "Compute FPC to 4 decimals (pause if needed)",
      "until": 1529.3
    },
    "steps": [
      {
        "t": 1529.3,
        "text": "Verify the keys together:",
        "text2": "900 ÷ 6,250 = 14.4% > 5% ✓",
        "text2At": 1531.4,
        "tone": "gold"
      },
      {
        "t": 1541.14,
        "text": "6,250 − 900 = 5,350",
        "text2": "5,350 ÷ 6,249 = 0.856137",
        "text2At": 1548.04,
        "tone": "teal"
      },
      {
        "t": 1554.94,
        "text": "√0.856137 = 0.9253 (or 0.9252)",
        "text2": "Pick closest 0.925x option on screen",
        "text2At": 1566.34,
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1503.64,
      "end": 1529.3,
      "dur": 25.7
    }
  },
  {
    "t0": 1572.82,
    "kind": "question",
    "heading": "Rapid Round · Q3 Normal Parent",
    "question": "Normal gold loans · μ = ₹10L · σ = ₹3L",
    "question2": "Tiny sample n = 9 from N = 5,000",
    "question2At": 1583.34,
    "question3": "Use normal for x̄? What is SE?",
    "question3At": 1589.14,
    "revealAt": 1604.22,
    "answer": "YES, she can!",
    "answerTone": "teal",
    "hold": {
      "start": 1593.7,
      "end": 1604.22,
      "dur": 10.5
    },
    "aCues": [
      {
        "t": 1605.76,
        "text": "Normal parent → exact normal for any n (even 9)"
      }
    ]
  },
  {
    "t0": 1616.16,
    "kind": "calcSum",
    "heading": "Rapid Q3 · Standard Error",
    "given": {
      "t": 1616.16,
      "text": "9 ÷ 5,000 = 0.18% ≤ 5% → no FPC needed"
    },
    "steps": [
      {
        "t": 1625.36,
        "text": "SE = 3 ÷ √9 = 3 ÷ 3 = ₹1 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1633.58,
    "kind": "question",
    "heading": "Set Your Pen Down · Recall 4 Rules",
    "question": "Say all 4 rules from memory:",
    "question2": "1. Single vs avg · 2. Normal vs skewed size",
    "question2At": 1639,
    "question3": "3. FPC formula · 4. Two keys for FPC",
    "question3At": 1645,
    "revealAt": 1671.5,
    "answer": "Let us check all four rules!",
    "answerTone": "gold",
    "hold": {
      "start": 1651.08,
      "end": 1671.58,
      "dur": 20.5
    }
  },
  {
    "t0": 1671.58,
    "kind": "mindMap",
    "heading": "Class Mind Map · CLT & FPC",
    "center": "CLT & FPC",
    "branches": [
      {
        "t": 1673.74,
        "label": "1. Bell of Means",
        "tone": "gold",
        "body": "Only averages bell"
      },
      {
        "t": 1678.8,
        "label": "2. Size Rule",
        "tone": "teal",
        "body": "Normal any · Skew 30+"
      },
      {
        "t": 1684.4,
        "label": "3. FPC Formula",
        "tone": "gold",
        "body": "√[(N−n)/(N−1)] ≤ 1"
      },
      {
        "t": 1696.97,
        "label": "4. Two Keys",
        "tone": "coral",
        "body": "WOR + n/N > 5%"
      }
    ],
    "doneAt": 1701.5,
    "hubTitle": "CLT & FPC"
  },
  {
    "t0": 1702.7,
    "kind": "cards",
    "heading": "Opening Puzzle · Solved",
    "cards": [
      {
        "t": 1702.7,
        "label": "Skewed Loan Book",
        "big": "n = 36 ≥ 30",
        "sub": "Bell curve safe for sample mean",
        "tone": "gold",
        "cues": [
          {
            "t": 1712,
            "text": "36 clears the 30-file CLT bar"
          }
        ]
      },
      {
        "t": 1719,
        "label": "Small Finite Desk",
        "big": "2 Keys + √",
        "sub": "WOR + > 5%, root the ratio",
        "tone": "teal",
        "highlightAt": 1719
      }
    ]
  },
  {
    "t0": 1727.3,
    "kind": "safeEnd",
    "title": "One-Line Homework & Next Class",
    "body": "n = 50 WOR from N = 2,000",
    "tone": "gold",
    "cues": [
      {
        "t": 1733.74,
        "text": "Find n ÷ N in % · Do you need FPC?"
      },
      {
        "t": 1745.94,
        "text": "Next: Point estimates & statistical estimation"
      }
    ]
  },
  {
    "t0": 1759.88,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1763.76,
    "tone": "gold"
  }
];
