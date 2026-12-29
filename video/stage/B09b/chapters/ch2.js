window.B09B_CHAPTERS = window.B09B_CHAPTERS || {};
window.B09B_CHAPTERS[2] = [
  {
    "t0": 347.88,
    "kind": "cards",
    "heading": "Three VaR Methods",
    "cards": [
      {
        "t": 351.5,
        "label": "Method 1",
        "big": "Var-Covar",
        "sub": "Parametric formula",
        "tone": "gold"
      },
      {
        "t": 354.5,
        "label": "Method 2",
        "big": "Historical",
        "sub": "Replay past days",
        "tone": "teal"
      },
      {
        "t": 356.5,
        "label": "Method 3",
        "big": "Monte Carlo",
        "sub": "Random paths",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 359.58,
    "kind": "cards",
    "heading": "1. Variance-Covariance",
    "cards": [
      {
        "t": 359.58,
        "label": "Also Called",
        "big": "Parametric",
        "sub": "Or Correlation Method",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 371.8,
        "label": "Best For",
        "big": "Linear Trades",
        "sub": "Plain bonds · FX spot",
        "tone": "teal"
      },
      {
        "t": 380.0,
        "label": "Weakness",
        "big": "Fat Tails",
        "sub": "Options · Crash risk",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 365.1,
        "text": "Volatilities & correlations",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 392.78,
    "kind": "cards",
    "heading": "2. Historical Simulation",
    "cards": [
      {
        "t": 392.78,
        "label": "Non-Parametric",
        "big": "250 Days",
        "sub": "Past moves",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 409.98,
        "label": "Pro",
        "big": "Options OK",
        "sub": "No normal curve",
        "tone": "gold"
      },
      {
        "t": 417.5,
        "label": "Limit",
        "big": "Window",
        "sub": "Stale if long",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 396.5,
        "text": "Replay last 250 days",
        "tone": "teal"
      },
      {
        "t": 423.1,
        "text": "Equal weight per day",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 427.48,
    "kind": "cards",
    "heading": "Weighted History · RiskMetrics",
    "cards": [
      {
        "t": 427.48,
        "label": "Recent Shocks",
        "big": "Higher Weight",
        "sub": "Older days fade out",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 438.0,
        "label": "RiskMetrics λ",
        "big": "0.94",
        "sub": "Daily decay factor",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 445.12,
    "kind": "cards",
    "heading": "3. Monte Carlo Simulation",
    "cards": [
      {
        "t": 445.12,
        "label": "How It Works",
        "big": "Random Paths",
        "sub": "1,000s of future runs",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 460.76,
        "label": "Pro & Con",
        "big": "Options OK",
        "sub": "Heavy IT · Model risk",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 447.4,
        "text": "Random future price paths",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 469.0,
    "kind": "equation",
    "heading": "Monte Carlo · Exam Note",
    "eq": "Handles options · Heavy IT cost",
    "sub": "Tested in July 2024 exam",
    "tone": "gold",
    "foots": [
      {
        "t": 473.0,
        "text": "July 2024 exam question",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 478.3,
    "kind": "trap",
    "heading": "Exam Naming Trap",
    "myth": {
      "t": 478.3,
      "label": "Correlation Method?",
      "body": "Generates random paths?"
    },
    "truth": {
      "t": 485.0,
      "label": "Fact",
      "body": "Correlation = Parametric Var-Covar"
    }
  },
  {
    "t0": 492.28,
    "kind": "question",
    "heading": "Check 1 · 99% VaR",
    "question": "Does 99% VaR cap the worst possible loss?",
    "options": [
      {
        "t": 496.0,
        "text": "Yes — cap",
        "correct": false
      },
      {
        "t": 498.0,
        "text": "No — 1% can breach",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 505.2,
    "answer": "No — breach size is unknown",
    "answerTone": "coral",
    "hold": {
      "start": 501.01,
      "end": 505.01,
      "dur": 4.0
    }
  },
  {
    "t0": 512.24,
    "kind": "question",
    "heading": "Check 2 · Replay Past Days",
    "question": "Which method replays actual past daily moves?",
    "options": [
      {
        "t": 515.5,
        "text": "Var-Covar",
        "correct": false
      },
      {
        "t": 517.0,
        "text": "Historical Sim",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 523.52,
    "answer": "Historical Simulation",
    "answerTone": "teal",
    "hold": {
      "start": 519.43,
      "end": 523.43,
      "dur": 4.0
    }
  },
  {
    "t0": 528.54,
    "kind": "question",
    "heading": "Check 3 · 1 Apr 2027 Rule",
    "question": "Internal VaR allowed for Indian regulatory capital?",
    "options": [
      {
        "t": 533.0,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 535.0,
        "text": "No — SSA",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 543.08,
    "answer": "No — Simplified Standardised Approach",
    "answerTone": "coral",
    "hold": {
      "start": 538.9,
      "end": 542.9,
      "dur": 4.0
    }
  },
  {
    "t0": 550.0,
    "kind": "cards",
    "heading": "Concept Recap",
    "cards": [
      {
        "t": 550.0,
        "label": "VaR",
        "big": "Cut-Off",
        "sub": "Not worst case",
        "tone": "gold"
      },
      {
        "t": 556.5,
        "label": "3 Methods",
        "big": "VC · HS · MC",
        "sub": "VC · Hist · MC",
        "tone": "teal"
      },
      {
        "t": 564.0,
        "label": "India",
        "big": "Internal",
        "sub": "Not for Pillar 1",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 564.6,
        "text": "India keeps VaR internal",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 568.52,
    "kind": "question",
    "heading": "Bridge to Calculator Sums",
    "question": "Which method uses normal returns & a closed formula?",
    "revealAt": 581.84,
    "answer": "Variance-Covariance (Parametric)",
    "hold": {
      "start": 577.51,
      "end": 581.51,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 570.9,
        "text": "Which uses closed formula?",
        "tone": "gold"
      }
    ]
  }
];
