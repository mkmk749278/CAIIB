window.ABM_A10_CHAPTERS = window.ABM_A10_CHAPTERS || {};
window.ABM_A10_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Recap · Thousand-Account Bayes Tree",
    "cards": [
      {
        "t": 0.0,
        "accent": "gold",
        "tag": "BRANCH DESK",
        "big": "12 NPAs",
        "sub": "60% share × 2% NPA"
      },
      {
        "t": 15.22,
        "accent": "teal",
        "tag": "EXTERNAL DSAs",
        "big": "20 NPAs",
        "sub": "40% share × 5% NPA"
      }
    ],
    "subBeats": [
      {
        "t": 7.5,
        "text": "Branch 60%×2% = 12 NPAs · DSA 40%×5% = 20 NPAs"
      },
      {
        "t": 18.16,
        "text": "20 ÷ 32 = 62.5% of bad loans from DSAs"
      }
    ],
    "beats": [
      0.55,
      7.83
    ]
  },
  {
    "t0": 26.56,
    "kind": "cards",
    "heading": "New Retail Loan · Three Scenarios",
    "cards": [
      {
        "t": 26.56,
        "accent": "gold",
        "tag": "STRONG YEAR",
        "big": "+₹10 L",
        "sub": "High economy profit"
      },
      {
        "t": 39.04,
        "accent": "teal",
        "tag": "NORMAL YEAR",
        "big": "+₹4 L",
        "sub": "Steady economy profit"
      },
      {
        "t": 42.04,
        "accent": "coral",
        "tag": "DOWNTURN",
        "big": "−₹6 L",
        "sub": "Loss in bad economy"
      }
    ],
    "subBeats": [
      {
        "t": 54.72,
        "text": "Two questions: average return & risk?"
      }
    ],
    "beats": [
      26.61,
      45.45
    ]
  },
  {
    "t0": 59.3,
    "kind": "list",
    "heading": "Today's Toolkit · Risk & Return",
    "rows": [
      {
        "t": 59.3,
        "k": "Step 1",
        "v": "Classify random variables (X)",
        "accent": "gold"
      },
      {
        "t": 69.8,
        "k": "Step 2",
        "v": "Verify any probability table",
        "accent": "teal"
      },
      {
        "t": 72.42,
        "k": "Step 3",
        "v": "Expected value, variance & SD",
        "accent": "gold"
      },
      {
        "t": 77.54,
        "k": "Step 4",
        "v": "Instant linear fee updates",
        "accent": "teal"
      }
    ],
    "beats": [
      59.35,
      66.17
    ]
  },
  {
    "t0": 82.02,
    "kind": "cards",
    "heading": "What Is a Random Variable (X)?",
    "cards": [
      {
        "t": 82.02,
        "accent": "gold",
        "tag": "RANDOM OUTCOME",
        "big": "X = Number",
        "sub": "Rupees or ATM cash-outs"
      },
      {
        "t": 100.16,
        "accent": "teal",
        "tag": "TWO KINDS",
        "big": "Count / Measure",
        "sub": "Whole steps vs smooth scale"
      }
    ],
    "beats": [
      82.07,
      86.87,
      100.21
    ],
    "subBeats": [
      {
        "t": 86.87,
        "text": "Random variable X assigns a number to every outcome"
      }
    ]
  },
  {
    "t0": 111.28,
    "kind": "cards",
    "heading": "Discrete vs Continuous Random Variable",
    "cards": [
      {
        "t": 111.28,
        "accent": "gold",
        "tag": "DISCRETE (COUNT)",
        "big": "0, 1, 2, 3",
        "sub": "ATM cash-outs · Coin heads"
      },
      {
        "t": 127.2,
        "accent": "teal",
        "tag": "CONTINUOUS (MEASURE)",
        "big": "Any Value",
        "sub": "Wait time · Yield · Gold wt"
      }
    ],
    "subBeats": [
      {
        "t": 118.5,
        "text": "Countable values: 0, 1, 2, or 3 ATM cash-outs"
      },
      {
        "t": 125.6,
        "text": "Discrete: listed one by one with clear gaps"
      },
      {
        "t": 135.8,
        "text": "Continuous: any fraction inside a range"
      },
      {
        "t": 138.45,
        "text": "Bank examples: loan wait time, yield, gold weight"
      }
    ],
    "beats": [
      111.33,
      127.25,
      138.45
    ]
  },
  {
    "t0": 146.28,
    "kind": "cards",
    "heading": "Continuous Rule · Interval Only",
    "cards": [
      {
        "t": 146.28,
        "accent": "coral",
        "tag": "ONE EXACT POINT",
        "big": "P(X = 4) = 0",
        "sub": "Zero chance at exact value"
      },
      {
        "t": 162.88,
        "accent": "teal",
        "tag": "OVER AN INTERVAL",
        "big": "3 to 5 min",
        "sub": "Always measure over a range"
      }
    ],
    "subBeats": [
      {
        "t": 154.5,
        "text": "Exact point chance = 0 · Use intervals (3–5 min)"
      },
      {
        "t": 166.36,
        "text": "Count it for discrete · measure for continuous"
      }
    ],
    "beats": [
      146.33,
      166.41
    ]
  },
  {
    "t0": 172.6,
    "kind": "question",
    "heading": "Quick Check · Discrete or Continuous?",
    "question": "1) Bounced cheques/day  2) Loan clearing minutes?",
    "options": [
      {
        "k": "A",
        "text": "Discrete · Continuous",
        "t": 180.18
      },
      {
        "k": "B",
        "text": "Continuous · Discrete",
        "t": 183.64
      }
    ],
    "hold": {
      "start": 190.05,
      "end": 197.05,
      "dur": 7.0
    },
    "answerT": 197.56,
    "correct": "A",
    "answerText": "Cheques: Discrete · Time: Continuous",
    "answerSub": "Count cheques; measure time",
    "beats": [
      172.65,
      186.93,
      197.61,
      205.01
    ],
    "subBeats": [
      {
        "t": 186.95,
        "text": "Which is discrete, which continuous?"
      },
      {
        "t": 205.05,
        "text": "Exact minutes: continuous scale"
      }
    ]
  }
];
