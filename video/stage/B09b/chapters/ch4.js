window.B09B_CHAPTERS = window.B09B_CHAPTERS || {};
window.B09B_CHAPTERS[4] = [
  {
    "t0": 947.01,
    "kind": "equation",
    "heading": "June 2026 Case · Exam Chain",
    "eq": "Returns → Mean → SD → VaR",
    "sub": "Worked end to end",
    "tone": "gold"
  },
  {
    "t0": 958.0,
    "kind": "cards",
    "heading": "Godavari Bank · Given Data",
    "cards": [
      {
        "t": 958.0,
        "label": "Position",
        "big": "4,000 Bonds",
        "sub": "₹1,000 each",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 963.69,
        "label": "5 Returns",
        "big": "+4,−2,+2,0,+1%",
        "sub": "Daily series",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 971.5,
    "kind": "equation",
    "heading": "Find Value & Mean First",
    "eq": "Value = 4,000 × ₹1,000",
    "sub": "Then average 5 returns",
    "tone": "teal"
  },
  {
    "t0": 979.25,
    "kind": "calcSum",
    "heading": "Step 1 · Value & Mean",
    "given": {
      "t": 979.25,
      "text": "4,000 bonds @ ₹1,000 · +4, −2, +2, 0, +1%"
    },
    "steps": [
      {
        "t": 997.54,
        "text": "Value = 4,000 × 1,000 = ₹40 lakh",
        "tone": "teal"
      },
      {
        "t": 1004.0,
        "text": "Mean = (4−2+2+0+1) ÷ 5 = 1%",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 985.334,
      "end": 997.334,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1010.01,
    "kind": "calcSum",
    "heading": "Step 2 · Population Variance",
    "given": {
      "t": 1010.01,
      "text": "Returns: 4, −2, 2, 0, 1 · Mean = 1%"
    },
    "steps": [
      {
        "t": 1045.93,
        "text": "Dev: +3, −3, +1, −1, 0",
        "tone": "teal"
      },
      {
        "t": 1051.5,
        "text": "Squares: 9+9+1+1+0 = 20",
        "tone": "teal"
      },
      {
        "t": 1057.0,
        "text": "Variance = 20 ÷ 5 = 4",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1025.784,
      "end": 1045.784,
      "dur": 20.0,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1013.2,
        "text": "Subtract 1% mean & square",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1061.89,
    "kind": "question",
    "heading": "Step 3 · Daily Volatility",
    "question": "Variance = 4. Daily standard deviation = ?",
    "revealAt": 1072.71,
    "answer": "√4 = 2% daily volatility",
    "hold": {
      "start": 1068.424,
      "end": 1072.424,
      "dur": 4.0
    }
  },
  {
    "t0": 1075.87,
    "kind": "calcSum",
    "heading": "Step 4 · 1-Day VaR",
    "given": {
      "t": 1075.87,
      "text": "₹40 lakh · σ = 2% · z = 2.33"
    },
    "steps": [
      {
        "t": 1097.56,
        "text": "2% of ₹40 L = ₹80,000",
        "tone": "teal"
      },
      {
        "t": 1102.5,
        "text": "80,000 × 2.33 = ₹1,86,400",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1087.556,
      "end": 1097.556,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1108.53,
    "kind": "calcSum",
    "heading": "Step 5 · 25-Day VaR",
    "given": {
      "t": 1108.53,
      "text": "1-day VaR = ₹1,86,400 · t = 25 days"
    },
    "steps": [
      {
        "t": 1128.47,
        "text": "√25 = 5 × ₹1,86,400 = ₹9,32,000",
        "tone": "gold"
      },
      {
        "t": 1134.5,
        "text": "Answer: ₹9.32 lakh",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1138.43,
        "text": "Check crore vs lakh carefully!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1118.284,
      "end": 1128.284,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1146.41,
    "kind": "question",
    "heading": "Time Scaling Quick Check",
    "question": "1-day VaR → 16-day VaR. Multiply by?",
    "revealAt": 1160.47,
    "answer": "× 4 (√16 = 4)",
    "hold": {
      "start": 1156.324,
      "end": 1160.324,
      "dur": 4.0
    }
  },
  {
    "t0": 1165.0,
    "kind": "cards",
    "heading": "Combining Two Books",
    "cards": [
      {
        "t": 1165.0,
        "label": "Bonds + Equities",
        "big": "4 + 3 = 7 cr?",
        "sub": "Only if ρ = +1",
        "tone": "coral"
      },
      {
        "t": 1180.35,
        "label": "ρ < +1",
        "big": "Diversifies",
        "sub": "Cuts combined risk",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1171.7,
        "text": "4 + 3 = 7 only if ρ = +1",
        "tone": "coral"
      },
      {
        "t": 1187.4,
        "text": "ρ < +1 cuts total risk",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1192.53,
    "kind": "cards",
    "heading": "2-Asset Portfolio VaR",
    "cards": [
      {
        "t": 1192.53,
        "label": "Formula",
        "big": "√(V₁² + V₂² + 2ρV₁V₂)",
        "sub": "ρ = correlation",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1204.17,
    "kind": "calcSum",
    "heading": "Example · ρ = +0.50",
    "given": {
      "t": 1204.17,
      "text": "Bond ₹4 cr · Equity ₹3 cr · ρ = +0.50"
    },
    "steps": [
      {
        "t": 1234.79,
        "text": "4² + 3² = 16 + 9 = 25",
        "tone": "teal"
      },
      {
        "t": 1239.55,
        "text": "2 × 0.5 × 4 × 3 = 12",
        "tone": "teal"
      },
      {
        "t": 1245.71,
        "text": "√(25 + 12) = √37",
        "tone": "gold"
      },
      {
        "t": 1255.11,
        "text": "₹6.08 cr (saved ₹0.92 cr)",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1216.634,
      "end": 1234.634,
      "dur": 18.0,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1211.4,
        "text": "Work 3 pieces inside √",
        "tone": "gold"
      },
      {
        "t": 1258.1,
        "text": "Saved ₹0.92 crore",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1264.13,
    "kind": "cards",
    "heading": "Two Boundary Shortcuts",
    "cards": [
      {
        "t": 1264.13,
        "label": "ρ = 0 (Uncorr.)",
        "big": "√(4² + 3²)",
        "sub": "= ₹5.00 crore",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1273.39,
        "label": "ρ = −1 (Opposite)",
        "big": "|4 − 3|",
        "sub": "= ₹1.00 crore",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1266.6,
        "text": "ρ = 0 → √(16+9) = 5 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1284.63,
    "kind": "question",
    "heading": "Check 1 · ρ = +1",
    "question": "Correlation +1. Diversification benefit?",
    "revealAt": 1296.59,
    "answer": "ZERO — plain sum V₁ + V₂",
    "hold": {
      "start": 1292.254,
      "end": 1296.254,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 1286.7,
        "text": "When ρ = +1, benefit = ?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1302.71,
    "kind": "question",
    "heading": "Check 2 · Negative ρ",
    "question": "If ρ < 0, combined VaR vs ρ = 0 is?",
    "revealAt": 1314.55,
    "answer": "BELOW (2ρ term subtracts)",
    "hold": {
      "start": 1310.234,
      "end": 1314.234,
      "dur": 4.0
    }
  },
  {
    "t0": 1320.63,
    "kind": "cards",
    "heading": "Portfolio VaR Recap",
    "cards": [
      {
        "t": 1320.63,
        "label": "Always Safe",
        "big": "√(V₁²+V₂²+2ρV₁V₂)",
        "sub": "Only ρ = +1 adds straight",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1329.4,
        "text": "Only ρ = +1 adds straight",
        "tone": "gold"
      }
    ]
  }
];
