window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[5] = [
  {
    "t0": 1603.15,
    "kind": "cards",
    "heading": "Gwalior Branch Case Study: Given Figures",
    "cards": [
      {
        "t": 1618.53,
        "label": "1,000 Loans",
        "big": "14 + 21 NPAs",
        "sub": "Branch 700 (2%=14)",
        "sub2": "App 300 (7%=21)",
        "sub2At": 1631.31,
        "tone": "gold"
      },
      {
        "t": 1637.99,
        "label": "100 Audited",
        "big": "25 · 15 · 5",
        "sub": "25 Addr · 15 Nom",
        "sub2": "5 Both errors",
        "sub2At": 1646.53,
        "tone": "teal"
      },
      {
        "t": 1647.77,
        "label": "5 Officers",
        "big": "2 Sr · 3 Jr",
        "sub": "Pick 2-officer pair",
        "tone": "gold"
      }
    ],
    "subBeats": [
      {
        "t": 1603.15,
        "text": "Test all 5 probability tools",
        "tone": "teal"
      },
      {
        "t": 1611.27,
        "text": "Gwalior branch inspection",
        "tone": "gold"
      }
    ],
    "beats": [
      1621.44,
      1654.76
    ]
  },
  {
    "t0": 1657.79,
    "kind": "question",
    "heading": "Gwalior Q1: Document Audit (OR)",
    "question": "100 files: 25 address mismatch, 15 missing nominee, 5 both. P(at least one error)?",
    "subPrompt": {
      "t": 1665.37,
      "text": "Apply General Addition Rule to 100 files"
    },
    "hold": {
      "start": 1671.81,
      "end": 1681.81
    },
    "revealAt": 1682.05,
    "answer": "(25 + 15 − 5) ÷ 100 = 35 ÷ 100 = 0.35 (35%)",
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1693.93,
        "text": "Do not pick 0.40 — subtract the 5 overlap",
        "tone": "coral"
      }
    ],
    "beats": [
      1688.94
    ]
  },
  {
    "t0": 1699.27,
    "kind": "question",
    "heading": "Gwalior Q2: Channel Independence Claim",
    "question": "Branch & App cannot overlap. Are they independent?",
    "options": [
      {
        "t": 1713.27,
        "text": "Right — independent",
        "correct": false,
        "wrongMark": true
      },
      {
        "t": 1713.95,
        "text": "Wrong — strongly dependent",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "hold": {
      "start": 1715.28,
      "end": 1722.28
    },
    "revealAt": 1722.61,
    "answer": "Wrong! Mutually exclusive forces P(other) = 0",
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1706.33,
        "text": "Branch and App cannot overlap",
        "tone": "teal"
      },
      {
        "t": 1731.67,
        "text": "Knowing Branch forces P(App) = 0",
        "tone": "gold"
      },
      {
        "t": 1740.27,
        "text": "Mutually exclusive ≠ independent",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1745.15,
    "kind": "question",
    "heading": "Gwalior Q3: Bayes' Theorem (NPA Source)",
    "question": "14 Branch NPAs + 21 Digital App NPAs. Given a loan is NPA, P(Digital App)?",
    "subPrompt": {
      "t": 1754.33,
      "text": "Divide Digital App NPAs by total NPAs"
    },
    "hold": {
      "start": 1762.08,
      "end": 1772.08
    },
    "revealAt": 1772.32,
    "answer": "Total NPAs = 14 + 21 = 35 → 21 ÷ 35 = 0.60 (60%)",
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1783.49,
        "text": "Not 0.07 (forward rate) or 0.30 (prior share)",
        "tone": "coral"
      }
    ],
    "beats": [
      1746.7,
      1777.54
    ]
  },
  {
    "t0": 1793.71,
    "kind": "question",
    "heading": "Gwalior Q4: Three Independent ATMs",
    "question": "3 independent ATMs, each 10% down (90% up). P(at least one ATM goes down)?",
    "subPrompt": {
      "t": 1802.72,
      "text": "Use Complement Rule: 1 − P(all 3 stay up)"
    },
    "hold": {
      "start": 1810.43,
      "end": 1825.43
    },
    "revealAt": 1825.77,
    "answer": "P(All 3 up) = 0.90 × 0.90 × 0.90 = 0.729",
    "answer2": "1 − 0.729 = 0.271 (27.1% — not 30%!)",
    "answer2At": 1837.71,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1846.37,
        "text": "Adding 10% three times ignores multi-ATM overlap",
        "tone": "coral"
      }
    ],
    "beats": [
      1795.22,
      1806.52,
      1827.76
    ]
  },
  {
    "t0": 1855.51,
    "kind": "question",
    "heading": "Gwalior Q5: Vault Inspection Pair",
    "question": "5 officers (2 Senior, 3 Junior). Pick 2 at random. P(1 Senior & 1 Junior)?",
    "subPrompt": {
      "t": 1863.88,
      "text": "Order does not matter — use combinations"
    },
    "hold": {
      "start": 1870.73,
      "end": 1886.73
    },
    "revealAt": 1886.73,
    "answer": "Total 5C2 = 10 · Favorable 2C1 × 3C1 = 6",
    "answer2": "6 ÷ 10 = 0.60 (60% — not 6/20!)",
    "answer2At": 1890.73,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1898.03,
        "text": "Favorable 2 × 3 = 6 out of 10 pairs",
        "tone": "teal"
      },
      {
        "t": 1906.31,
        "text": "Do not use 5P2 = 20 when order does not matter",
        "tone": "coral"
      }
    ],
    "beats": [
      1899.1
    ]
  }
];
