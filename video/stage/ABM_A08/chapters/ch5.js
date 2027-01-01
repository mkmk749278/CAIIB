window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[5] = [
  {
    "t0": 1411.638,
    "kind": "list",
    "heading": "Treasury Case · Fund Alpha vs Fund Beta",
    "subBeats": [
      {
        "t": 1418.8,
        "text": "Brahmaputra Bank · Guwahati branch case"
      },
      {
        "t": 1426,
        "text": "Auditing two short-term bond funds before ALCO"
      },
      {
        "t": 1431.35,
        "text": "Daily yield change in basis points"
      },
      {
        "t": 1437.95,
        "text": "Both funds: SD = 6 bps → μ₂ = 36"
      },
      {
        "t": 1446.95,
        "text": "Alpha: Mean 20, Med 18, μ₄ = 4,536"
      },
      {
        "t": 1455.75,
        "text": "Beta: Mean 18, Med 20, μ₄ = 3,240"
      }
    ],
    "items": [
      {
        "t": 1440.238,
        "label": "SD & μ₂",
        "body": "Both SD = 6 bps · μ₂ = 36",
        "tone": "teal"
      },
      {
        "t": 1446.858,
        "label": "Fund Alpha",
        "body": "Mean 20 · Med 18 · μ₄ = 4,536",
        "tone": "gold"
      },
      {
        "t": 1455.658,
        "label": "Fund Beta",
        "body": "Mean 18 · Med 20 · μ₄ = 3,240",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1463.898,
    "kind": "question",
    "heading": "Case Q1 · Fund Alpha Skew & Bulk",
    "question": "Alpha: Mean 20, Med 18. Skew & bulk?",
    "options": [
      {
        "k": "A",
        "text": "Positive · bulk left",
        "t": 1473.438,
        "correct": true
      },
      {
        "k": "B",
        "text": "Negative · bulk right",
        "t": 1474.558,
        "correct": false
      }
    ],
    "hold": {
      "start": 1480.708,
      "end": 1487.708,
      "dur": 7
    },
    "correct": "A",
    "subBeats": [
      {
        "t": 1488.3,
        "text": "Mean 20 > Med 18 → positive skew"
      },
      {
        "t": 1492.2,
        "text": "Right tail lifts the mean"
      },
      {
        "t": 1503,
        "text": "Named for its tail"
      }
    ],
    "revealAt": 1487.958,
    "answer": "Positive · bulk left",
    "answer2": "20 > 18",
    "answer2At": 1492.96
  },
  {
    "t0": 1510.398,
    "kind": "question",
    "heading": "Case Q2 · Fund Alpha Median Skewness",
    "question": "Fund Alpha: Mean 20, Med 18, SD 6. Find median Sk.",
    "options": [
      {
        "k": "1",
        "text": "Mean = 20 · Median = 18",
        "t": 1513.838
      },
      {
        "k": "2",
        "text": "SD = 6 · Median Sk = ?",
        "t": 1516.818
      }
    ],
    "hold": {
      "start": 1521.538,
      "end": 1531.538,
      "dur": 10
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 1532.05,
        "text": "Step 1: 20 − 18 = 2"
      },
      {
        "t": 1537.15,
        "text": "Step 2: 2 × 3 = 6 → 6 ÷ 6 = +1.00"
      },
      {
        "t": 1543.718,
        "text": "Back-check: (+1 × 6 ÷ 3) + 18 = 20"
      }
    ],
    "revealAt": 1531.723,
    "answer": "Sk = +1.00",
    "answer2": "3 × (20 − 18) ÷ 6 = 6 ÷ 6 = +1.00",
    "answer2At": 1536.72
  },
  {
    "t0": 1551.818,
    "kind": "question",
    "heading": "Case Q3 · Fund Alpha Kurtosis",
    "question": "Fund Alpha: μ₂ = 36, μ₄ = 4,536. Find β₂, γ₂, shape.",
    "options": [
      {
        "k": "1",
        "text": "μ₂ = 36 · μ₄ = 4,536",
        "t": 1558.698
      },
      {
        "k": "2",
        "text": "β₂ = ? · γ₂ = ? · Curve = ?",
        "t": 1564.338
      }
    ],
    "hold": {
      "start": 1568.658,
      "end": 1593.658,
      "dur": 25
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 1594.15,
        "text": "Step 1: 36 × 36 = 1,296"
      },
      {
        "t": 1601.75,
        "text": "Step 2: 4,536 ÷ 1,296 = 3.50"
      },
      {
        "t": 1608.85,
        "text": "Excess γ₂ = 3.50 − 3 = +0.50"
      },
      {
        "t": 1616.258,
        "text": "β₂ = 3.50 > 3 → Leptokurtic (fat tails)"
      },
      {
        "t": 1618.918,
        "text": "SD⁴ check: 6⁴ = 1,296 · 3.50 × 1,296 = 4,536"
      }
    ],
    "revealAt": 1593.818,
    "answer": "β₂ = 3.50 · γ₂ = +0.50 · Leptokurtic",
    "answer2": "36² = 1,296 · 4,536 ÷ 1,296 = 3.50",
    "answer2At": 1598.82
  },
  {
    "t0": 1630.418,
    "kind": "question",
    "heading": "Case Q4 · Fund Beta Kurtosis",
    "question": "Fund Beta: μ₂² = 1,296, μ₄ = 3,240. Find β₂, γ₂, shape.",
    "options": [
      {
        "k": "1",
        "text": "μ₂² = 1,296 · μ₄ = 3,240",
        "t": 1634.062
      },
      {
        "k": "2",
        "text": "β₂ = ? · γ₂ = ? · Shape = ?",
        "t": 1636.478
      }
    ],
    "hold": {
      "start": 1645.828,
      "end": 1657.828,
      "dur": 12
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 1658.35,
        "text": "3,240 ÷ 1,296 = 2.50"
      },
      {
        "t": 1665.75,
        "text": "Excess γ₂ = 2.50 − 3 = −0.50"
      },
      {
        "t": 1674.205,
        "text": "Back-check: 2.50 × 1,296 = 3,240"
      }
    ],
    "revealAt": 1657.958,
    "answer": "β₂ = 2.50 · γ₂ = −0.50 · Platykurtic",
    "answer2": "3,240 ÷ 1,296 = 2.50 · 2.50 − 3 = −0.50",
    "answer2At": 1662.96
  },
  {
    "t0": 1680.998,
    "kind": "question",
    "heading": "Case Q5 · Heavier Tail-Shock Risk",
    "question": "Both SD = 6 bps. Which fund hides heavier tail risk?",
    "options": [
      {
        "k": "A",
        "text": "Fund Alpha",
        "t": 1686.538,
        "correct": true
      },
      {
        "k": "B",
        "text": "Fund Beta",
        "t": 1690.098,
        "correct": false
      }
    ],
    "hold": {
      "start": 1694.498,
      "end": 1701.498,
      "dur": 7
    },
    "correct": "A",
    "subBeats": [
      {
        "t": 1703.818,
        "text": "Fund Beta: platykurtic, milder"
      },
      {
        "t": 1712.8,
        "text": "Right tail stretched by +1.00"
      }
    ],
    "revealAt": 1701.898,
    "answer": "Fund Alpha",
    "answer2": "β₂ 3.50, skew +1.00",
    "answer2At": 1706.9
  }
];
