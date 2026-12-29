window.B07b_CHAPTERS = window.B07b_CHAPTERS || {};
window.B07b_CHAPTERS[2] = [
  {
    "t0": 349.73,
    "kind": "question",
    "heading": "Chapter 2 · BIA Capital Charge",
    "question": "India's active Op Risk method?",
    "hold": {
      "start": 362.51,
      "end": 365.51,
      "dur": 3.0
    },
    "foots": [
      {
        "t": 354.73,
        "text": "Basic Indicator Approach (BIA)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 365.7,
    "kind": "equation",
    "heading": "BIA Formula",
    "eq": "KBIA = 15% × Avg Positive GI (3 yr)",
    "sub": "Alpha (α) = 15%",
    "tone": "gold",
    "foots": [
      {
        "t": 371.2,
        "text": "3 prior completed years",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 376.52,
    "kind": "question",
    "heading": "Apply BIA to ₹360 cr Avg GI",
    "question": "₹360 cr × 15% = ? (then × 12.5)",
    "hold": {
      "start": 386.02,
      "end": 396.02,
      "dur": 10.0
    },
    "foots": [
      {
        "t": 381.02,
        "text": "Use 0.15 on calculator",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 396.22,
    "kind": "cards",
    "heading": "BIA Charge → Operational RWA",
    "cards": [
      {
        "t": 396.22,
        "label": "Capital Charge",
        "big": "₹54 cr",
        "sub": "360 × 15%",
        "tone": "gold"
      },
      {
        "t": 403.5,
        "label": "Operational RWA",
        "big": "₹675 cr",
        "sub": "54 × 12.5",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 402.22,
        "text": "Capital charge = ₹54 cr",
        "tone": "gold"
      },
      {
        "t": 407.72,
        "text": "Op RWA = ₹675 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 413.1,
    "kind": "cards",
    "heading": "Why Multiply by 12.5?",
    "cards": [
      {
        "t": 413.1,
        "label": "Basel Floor",
        "big": "100 ÷ 8",
        "sub": "Equals 12.5",
        "tone": "teal"
      },
      {
        "t": 419.2,
        "label": "RBI Rule",
        "big": "Still 12.5",
        "sub": "Even at 9% CRAR",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 419.5,
        "text": "India uses 9% CRAR, still × 12.5",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 413.14,
    "kind": "equation",
    "heading": "Why Multiply by 12.5?",
    "eq": "100 ÷ 8 = 12.5 (Basel 8% min)",
    "sub": "Never use 100/9 (11.11)!",
    "tone": "gold",
    "foots": [
      {
        "t": 418.64,
        "text": "RBI prescribes ×12.5",
        "tone": "coral"
      },
      {
        "t": 419.5,
        "text": "RBI fixes factor at 12.5",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 424.52,
    "kind": "question",
    "heading": "Loss Year Trap",
    "question": "GI: ₹400, −₹50, ₹500 · Divide by?",
    "hold": {
      "start": 435.86,
      "end": 439.86,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 429.52,
        "text": "Drop −₹50 or keep it?",
        "tone": "gold"
      },
      {
        "t": 434.4,
        "text": "Drop negative year?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 440.02,
    "kind": "cards",
    "heading": "BIA Negative-Year Rule",
    "cards": [
      {
        "t": 440.02,
        "label": "Year ≤ 0",
        "big": "DROP",
        "sub": "From numerator",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 445.02,
        "label": "Count (n)",
        "big": "DROP",
        "sub": "From denominator",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 450.98,
    "kind": "cards",
    "heading": "Loss Year Calculation",
    "cards": [
      {
        "t": 450.98,
        "label": "Positive Years",
        "big": "60 + 75",
        "sub": "15% of 400 & 500",
        "tone": "gold"
      },
      {
        "t": 458.5,
        "label": "Divide by 2",
        "big": "₹67.5 cr",
        "sub": "135 ÷ 2 positive yrs",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 457.48,
        "text": "n = 2 positive years only",
        "tone": "gold"
      },
      {
        "t": 462.98,
        "text": "Charge = ₹67.5 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 467.42,
    "kind": "cards",
    "heading": "Two Classic Wrong Options",
    "cards": [
      {
        "t": 467.42,
        "label": "Wrong ÷ 3",
        "big": "₹45 cr",
        "sub": "Kept 3 in divisor",
        "tone": "coral"
      },
      {
        "t": 473.92,
        "label": "Wrong incl. −50",
        "big": "₹42.5 cr",
        "sub": "Offset loss year",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 478.5,
        "text": "Wrong: keeps loss year",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 481.74,
    "kind": "question",
    "heading": "Reverse Formula Check (Jun 2026)",
    "question": "GI ₹300 cr · Charge ₹45 cr → α = ?",
    "hold": {
      "start": 493.41,
      "end": 498.41,
      "dur": 5.0
    },
    "foots": [
      {
        "t": 486.74,
        "text": "45 ÷ 300 = ?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 498.68,
    "kind": "equation",
    "heading": "Alpha Verified",
    "eq": "45 ÷ 300 = 0.15 → α = 15%",
    "sub": "Under BIA, α is always 15%",
    "tone": "teal"
  },
  {
    "t0": 507.32,
    "kind": "question",
    "heading": "Edge Check · Zero GI Year",
    "question": "GI = ₹0 in 1 year: keep or drop?",
    "hold": {
      "start": 514.87,
      "end": 518.87,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 510.32,
        "text": "Zero counts or drops?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 519.05,
    "kind": "question",
    "heading": "Multiplier Recall",
    "question": "Op Risk charge → RWA factor?",
    "hold": {
      "start": 526.78,
      "end": 530.78,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 522.05,
        "text": "Same factor as market risk",
        "tone": "teal"
      },
      {
        "t": 523.1,
        "text": "Charge × ? = Op RWA",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 531.1,
    "kind": "list",
    "heading": "Chapter 2 Recap · BIA",
    "items": [
      {
        "t": 531.6,
        "text": "α = 15% of positive 3-yr GI",
        "tone": "gold"
      },
      {
        "t": 536.6,
        "text": "Drop GI ≤ 0 from BOTH sides",
        "tone": "coral"
      },
      {
        "t": 541.6,
        "text": "Charge × 12.5 = Op RWA",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 547.44,
      "end": 548.44,
      "dur": 1.0
    }
  }
];
