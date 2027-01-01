window.ABM_A07_CHAPTERS = window.ABM_A07_CHAPTERS || {};
window.ABM_A07_CHAPTERS[5] = [
  {
    "t0": 1391.1,
    "kind": "cards",
    "heading": "Back to Kalpana's Two-Branch Contest",
    "cards": [
      {
        "t": 1391.1,
        "label": "Lucknow",
        "big": "x̄=₹40L, σ=₹6L",
        "sub": "Smaller raw SD (₹6L)",
        "tone": "gold"
      },
      {
        "t": 1401.5,
        "label": "Kanpur",
        "big": "x̄=₹80L, σ=₹8L",
        "sub": "Larger raw SD (₹8L)",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1413.14,
    "kind": "cards",
    "heading": "Why Raw SD Misleads · Enter CV",
    "cards": [
      {
        "t": 1413.14,
        "label": "Different Scales",
        "big": "₹6L / ₹40L",
        "sub": "Bigger proportional wobble",
        "tone": "coral"
      },
      {
        "t": 1423.5,
        "label": "Different Units",
        "big": "cm vs kg",
        "sub": "Cannot compare raw SDs",
        "tone": "teal"
      },
      {
        "t": 1434.0,
        "label": "Relative Spread",
        "big": "CV = SD ÷ x̄",
        "sub": "Compare on one scale",
        "tone": "gold"
      },
      {
        "t": 1442.5,
        "label": "As Percentage",
        "big": "(SD ÷ x̄) × 100",
        "sub": "Pure percentage of mean",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1450.8,
    "kind": "calcSum",
    "heading": "CV Settles Lucknow vs Kanpur",
    "given": {
      "t": 1450.8,
      "text": "CV = (SD ÷ Mean) × 100"
    },
    "steps": [
      {
        "t": 1455.5,
        "text": "Lucknow: (6 ÷ 40) × 100 = 15%",
        "tone": "coral"
      },
      {
        "t": 1463.5,
        "text": "Kanpur: (8 ÷ 80) × 100 = 10%",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1470.92,
    "kind": "cards",
    "heading": "Lower CV = More Consistent",
    "cards": [
      {
        "t": 1470.92,
        "label": "Lucknow CV",
        "big": "15%",
        "sub": "Higher relative wobble",
        "tone": "coral"
      },
      {
        "t": 1481.0,
        "label": "Kanpur CV",
        "big": "10% · Steadier",
        "sub": "Wins despite ₹8L raw SD",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1493.18,
    "kind": "cards",
    "heading": "Two CV Exam Traps",
    "cards": [
      {
        "t": 1493.18,
        "label": "Coeff. of SD",
        "big": "SD ÷ Mean",
        "sub": "Same ratio, no ×100",
        "tone": "teal"
      },
      {
        "t": 1502.0,
        "label": "Lucknow Example",
        "big": "6 ÷ 40 = 0.15",
        "sub": "Decimal, not percentage",
        "tone": "teal"
      },
      {
        "t": 1511.5,
        "label": "Mean = 0 Trap",
        "big": "CV Breaks",
        "sub": "Cannot divide by zero",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1520.0,
        "label": "Near-Zero Mean",
        "big": "CV Explodes",
        "sub": "Valid only when Mean > 0",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1528.52,
    "kind": "cards",
    "heading": "Back-Solving Mean from SD & CV",
    "cards": [
      {
        "t": 1528.52,
        "label": "Start Formula",
        "big": "CV=(SD÷x̄)×100",
        "sub": "Given SD and CV",
        "tone": "teal"
      },
      {
        "t": 1539.0,
        "label": "Rearranged",
        "big": "(SD÷CV)×100",
        "sub": "Equals Arithmetic Mean",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1549.5,
        "label": "Credit Portfolio",
        "big": "₹12L & 25%",
        "sub": "Find arithmetic mean",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1561.38,
    "kind": "calcSum",
    "heading": "Back-Solve Mean · Worked Example",
    "given": {
      "t": 1561.38,
      "text": "SD = ₹12L, CV = 25%"
    },
    "steps": [
      {
        "t": 1562.5,
        "text": "12 ÷ 25 = 0.48 → × 100 = ₹48 lakh",
        "tone": "gold"
      },
      {
        "t": 1574.0,
        "text": "Check: (12 ÷ 48) × 100 = 25%",
        "tone": "teal"
      },
      {
        "t": 1584.5,
        "text": "Traps: keep ×100; units in ₹ lakh (no %)",
        "tone": "coral"
      },
      {
        "t": 1595.5,
        "text": "Lower CV = steadier performance",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1604.96,
    "kind": "question",
    "heading": "Your Turn · Back-Solve Mean",
    "question": "Fee income: SD = ₹9 lakh, CV = 15%",
    "subPrompt": {
      "t": 1611.0,
      "text": "Find Arithmetic Mean in ₹ lakh"
    },
    "hold": {
      "start": 1617.413,
      "dur": 16.0,
      "end": 1633.413,
      "pauseSign": true
    }
  },
  {
    "t0": 1633.64,
    "kind": "calcSum",
    "heading": "Check · Back-Solve Mean",
    "given": {
      "t": 1633.64,
      "text": "SD = ₹9L, CV = 15%"
    },
    "steps": [
      {
        "t": 1635.5,
        "text": "9 ÷ 15 = 0.60 → × 100 = ₹60 lakh",
        "tone": "gold"
      },
      {
        "t": 1644.5,
        "text": "Check: (9 ÷ 60) × 100 = 15%",
        "tone": "teal"
      }
    ]
  }
];
