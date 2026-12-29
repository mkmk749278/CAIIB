window.B09B_CHAPTERS = window.B09B_CHAPTERS || {};
window.B09B_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Value at Risk (VaR)",
    "cards": [
      {
        "t": 0.5,
        "label": "Godavari Bank",
        "big": "Trading Floor",
        "sub": "People & guardrails",
        "tone": "teal"
      },
      {
        "t": 10.0,
        "label": "Tonight's Number",
        "big": "VaR",
        "sub": "Calculator ready",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 13.1,
        "text": "Calculator ready",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 15.36,
    "kind": "calcSum",
    "heading": "Last Class · 10-Day VaR",
    "given": {
      "t": 15.36,
      "text": "1-day VaR = ₹2 crore"
    },
    "prompt": {
      "t": 21.76,
      "until": 34.3,
      "text": "10-day VaR (√t rule) = ?"
    },
    "steps": [
      {
        "t": 34.3,
        "text": "√10 = 3.1623",
        "tone": "teal"
      },
      {
        "t": 41.2,
        "text": "2 × 3.1623 = ₹6.32 crore",
        "tone": "gold"
      },
      {
        "t": 46.8,
        "text": "NOT 2 × 10 = ₹20 cr!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 25.93,
      "end": 33.93,
      "dur": 8.0
    },
    "foots": [
      {
        "t": 47.4,
        "text": "Never × 10 — use √10",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 53.62,
    "kind": "cards",
    "heading": "Tonight's Plan",
    "cards": [
      {
        "t": 53.62,
        "label": "Exam Weight",
        "big": "Every Paper",
        "sub": "Theory or sums",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 59.5,
        "label": "Calculator",
        "big": "4 VaR Sums",
        "sub": "Plus what VaR misses",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 66.7,
    "kind": "question",
    "heading": "Warm-Up · Scaling Days",
    "question": "Scale 1-day volatility to 9 days. Multiply by?",
    "options": [
      {
        "t": 71.0,
        "text": "× 9",
        "correct": false
      },
      {
        "t": 72.5,
        "text": "× 3 (√9)",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 78.98,
    "answer": "× 3 — always √days",
    "hold": {
      "start": 74.98,
      "end": 78.98,
      "dur": 4.0
    },
    "answer2": "Key instinct for sums",
    "answer2At": 81.6
  },
  {
    "t0": 86.6,
    "kind": "cards",
    "heading": "Kiran's Bond Book",
    "cards": [
      {
        "t": 86.6,
        "label": "Holdings",
        "big": "₹100 crore",
        "sub": "Govt bonds",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 94.7,
        "label": "Middle Office",
        "big": "99 of 100",
        "sub": "Normal days loss?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 103.38,
    "kind": "question",
    "heading": "Is VaR the Worst Possible?",
    "question": "Can actual losses cross the 99% VaR figure?",
    "options": [
      {
        "t": 106.5,
        "text": "No — worst case",
        "correct": false
      },
      {
        "t": 108.5,
        "text": "Yes — can cross",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 116.36,
    "answer": "Exceedance threshold — NOT maximum loss",
    "answerTone": "coral",
    "hold": {
      "start": 111.98,
      "end": 115.98,
      "dur": 4.0
    }
  },
  {
    "t0": 126.64,
    "kind": "cards",
    "heading": "What VaR Estimates",
    "cards": [
      {
        "t": 126.64,
        "label": "Definition",
        "big": "Potential Loss",
        "sub": "Holding period · Confidence",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 137.4,
        "label": "RBI Note (28 Nov 2025)",
        "big": "95% – 99%",
        "sub": "Repealed 2002 Note",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 147.2,
        "text": "2025 Note repealed old 2002 Note",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 152.0,
    "kind": "cards",
    "heading": "Reading 99% 1-Day VaR = ₹2 cr",
    "cards": [
      {
        "t": 157.92,
        "label": "99 Days",
        "big": "≤ ₹2 cr",
        "sub": "Inside",
        "tone": "teal"
      },
      {
        "t": 162.5,
        "label": "1 in 100",
        "big": "> ₹2 cr",
        "sub": "Crosses",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 167.36,
        "label": "Blind Spot",
        "big": "Depth?",
        "sub": "Loss only",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 163.2,
        "text": "1 day in 100 can cross",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 179.32,
    "kind": "list",
    "heading": "Three VaR Parameters",
    "items": [
      {
        "t": 179.32,
        "text": "1. Holding period (days)",
        "tone": "gold"
      },
      {
        "t": 184.0,
        "text": "2. Confidence level (%)",
        "tone": "teal"
      },
      {
        "t": 187.5,
        "text": "3. Historical observation window",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 189.5,
        "text": "Higher confidence or days → Higher VaR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 195.04,
    "kind": "cards",
    "heading": "Basel 1996 Standard",
    "cards": [
      {
        "t": 195.04,
        "label": "Confidence",
        "big": "99%",
        "sub": "One-tailed",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 201.5,
        "label": "Holding Period",
        "big": "10 Days",
        "sub": "Unwind illiquid book",
        "tone": "teal"
      },
      {
        "t": 206.0,
        "label": "History",
        "big": "250 Days",
        "sub": "At least 1 full year",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 215.5,
    "kind": "cards",
    "heading": "Two Key Horizons",
    "cards": [
      {
        "t": 215.5,
        "label": "Basel Internal VaR",
        "big": "10 Days",
        "sub": "NOT 3 days / 6m",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 235.28,
        "label": "Back-Testing",
        "big": "1 Day",
        "sub": "99% one-tailed",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 228.36,
        "text": "Tested in Dec 2025 exam",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 249.32,
    "kind": "list",
    "heading": "RBI 2025 Governance",
    "items": [
      {
        "t": 249.32,
        "text": "1. Daily MTM, sensitivity & VaR limits",
        "tone": "gold"
      },
      {
        "t": 258.5,
        "text": "2. Independent market rates",
        "tone": "teal"
      },
      {
        "t": 264.5,
        "text": "3. Documented, validated, annual review",
        "tone": "gold"
      }
    ],
    "foots": []
  },
  {
    "t0": 271.5,
    "kind": "equation",
    "heading": "ALCO Oversight",
    "eq": "ALCO knows VaR limits & gaps",
    "sub": "Annual validation required",
    "tone": "teal"
  },
  {
    "t0": 278.62,
    "kind": "cards",
    "heading": "Middle Office Duties",
    "cards": [
      {
        "t": 278.62,
        "label": "Middle Office",
        "big": "Risk Daily",
        "sub": "VaR · Stop-loss · ALCO",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 290.78,
        "label": "Exam Distractors",
        "big": "NOT Dealing",
        "sub": "No front or back office",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 300.04,
    "kind": "question",
    "heading": "India Trap · Regulatory Capital",
    "question": "Can Indian banks use internal VaR for Pillar 1 capital?",
    "options": [
      {
        "t": 304.5,
        "text": "Yes — internal VaR",
        "correct": false
      },
      {
        "t": 306.5,
        "text": "No — Standardised",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 313.86,
    "answer": "NO — Standardised Duration Method",
    "answerTone": "coral",
    "hold": {
      "start": 309.69,
      "end": 313.69,
      "dur": 4.0
    },
    "answer2": "RBI: Standardised Duration",
    "answer2At": 314.8,
    "answer3": "VaR stays internal",
    "answer3At": 320.6
  },
  {
    "t0": 322.7,
    "kind": "cards",
    "heading": "2026–27 Market Risk Directions",
    "cards": [
      {
        "t": 322.7,
        "label": "Effective 1 Apr 2027",
        "big": "SSA Only",
        "sub": "Simplified Standardised",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 331.0,
    "kind": "cards",
    "heading": "VaR's Internal Role",
    "cards": [
      {
        "t": 331.0,
        "label": "Effective 1 Apr 2027",
        "big": "SSA Only",
        "sub": "Regulatory capital",
        "tone": "gold"
      },
      {
        "t": 338.08,
        "label": "Internal Tool",
        "big": "Comparable ₹",
        "sub": "Across trading desks",
        "tone": "teal",
        "highlight": true
      }
    ]
  }
];
