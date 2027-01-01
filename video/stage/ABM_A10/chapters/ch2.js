window.ABM_A10_CHAPTERS = window.ABM_A10_CHAPTERS || {};
window.ABM_A10_CHAPTERS[2] = [
  {
    "t0": 213.08,
    "kind": "list",
    "heading": "Probability Distribution (PMF)",
    "rows": [
      {
        "t": 213.08,
        "k": "Strong Year",
        "v": "X = +₹10 L   ·   P(x) = 0.30",
        "accent": "gold"
      },
      {
        "t": 226.58,
        "k": "Normal Year",
        "v": "X = +₹4 L    ·   P(x) = 0.50",
        "accent": "teal"
      },
      {
        "t": 231.84,
        "k": "Downturn",
        "v": "X = −₹6 L    ·   P(x) = ?",
        "accent": "coral"
      }
    ],
    "subBeats": [
      {
        "t": 239.18,
        "text": "Pairs every discrete X with its chance (PMF)"
      }
    ],
    "beats": [
      213.13,
      239.23
    ]
  },
  {
    "t0": 251.24,
    "kind": "cards",
    "heading": "Two Validity Checks · Every Table",
    "cards": [
      {
        "t": 251.24,
        "accent": "gold",
        "tag": "CHECK 1 · RANGE",
        "big": "0 ≤ P(x) ≤ 1",
        "sub": "Never negative, never > 1"
      },
      {
        "t": 264.22,
        "accent": "teal",
        "tag": "CHECK 2 · TOTAL",
        "big": "∑ P(x) = 1",
        "sub": "All rows add up to 1.00"
      }
    ],
    "subBeats": [
      {
        "t": 256.21,
        "text": "Rule 1: Every probability lies between 0 and 1"
      },
      {
        "t": 269.64,
        "text": "Every table adds to 1 before you multiply"
      },
      {
        "t": 276.19,
        "text": "Always run that sum check first."
      }
    ],
    "beats": [
      251.29,
      256.21,
      269.69,
      276.19
    ]
  },
  {
    "t0": 278.54,
    "kind": "calcSum",
    "heading": "Find Missing Probability · Downturn",
    "given": "P(Strong) = 0.30  ·  P(Normal) = 0.50",
    "steps": [
      {
        "t": 278.54,
        "label": "Add given rows",
        "val": "0.30 + 0.50 = 0.80"
      },
      {
        "t": 291.7,
        "label": "Subtract from 1",
        "val": "1 − 0.80 = 0.20"
      },
      {
        "t": 298.34,
        "label": "Downturn chance",
        "val": "0.20 (20%)"
      }
    ],
    "calc": {
      "t": 278.54,
      "t0": 278.54,
      "presses": [
        {
          "t": 283.74,
          "k": "0"
        },
        {
          "t": 284.29,
          "k": "."
        },
        {
          "t": 284.84,
          "k": "3"
        },
        {
          "t": 285.39,
          "k": "0"
        },
        {
          "t": 285.94,
          "k": "+"
        },
        {
          "t": 286.49,
          "k": "0"
        },
        {
          "t": 287.04,
          "k": "."
        },
        {
          "t": 287.59,
          "k": "5"
        },
        {
          "t": 288.14,
          "k": "0"
        },
        {
          "t": 288.69,
          "k": "="
        },
        {
          "t": 289.24,
          "k": "1"
        },
        {
          "t": 289.79,
          "k": "-"
        },
        {
          "t": 290.34,
          "k": "0"
        },
        {
          "t": 290.89,
          "k": "."
        },
        {
          "t": 291.44,
          "k": "8"
        },
        {
          "t": 291.99,
          "k": "0"
        },
        {
          "t": 292.54,
          "k": "="
        }
      ]
    },
    "beats": [
      278.59,
      283.89
    ],
    "subBeats": [
      {
        "t": 283.89,
        "text": "0.30 + 0.50 = 0.80 → 1 − 0.80 = 0.20"
      }
    ]
  },
  {
    "t0": 300.08,
    "kind": "question",
    "heading": "Calculator Check · Lobby ATM Cash-Outs",
    "question": "P(0)=0.40, P(1)=0.30, P(2)=0.20. Find missing P(3):",
    "options": [
      {
        "k": "A",
        "text": "0.90",
        "t": 308.749
      },
      {
        "k": "B",
        "text": "0.10 (10%)",
        "t": 312.14
      }
    ],
    "hold": {
      "start": 322.89,
      "end": 332.89,
      "dur": 10.0
    },
    "answerT": 333.135,
    "correct": "B",
    "answerText": "P(3) = 0.10 (10% chance)",
    "answerSub": "0.40 + 0.30 + 0.20 = 0.90 → 1 − 0.90 = 0.10",
    "beats": [
      300.13,
      320.11,
      333.185,
      343.51
    ],
    "subBeats": [
      {
        "t": 320.11,
        "text": "Find missing probability P(3) so total equals 1"
      },
      {
        "t": 343.51,
        "text": "1 − 0.90 = 0.10 (10% chance of 3 cash-outs)"
      }
    ]
  },
  {
    "t0": 352.18,
    "kind": "list",
    "heading": "Cumulative Distribution Function · F(x)",
    "rows": [
      {
        "t": 352.18,
        "k": "F(0)  [X ≤ 0]",
        "v": "0.40",
        "accent": "gold"
      },
      {
        "t": 372.0,
        "k": "F(1)  [X ≤ 1]",
        "v": "0.40 + 0.30 = 0.70",
        "accent": "teal"
      },
      {
        "t": 377.946,
        "k": "F(2)  [X ≤ 2]",
        "v": "0.70 + 0.20 = 0.90",
        "accent": "gold"
      },
      {
        "t": 374.889,
        "k": "F(3)  [X ≤ 3]",
        "v": "0.90 + 0.10 = 1.00",
        "accent": "teal"
      }
    ],
    "subBeats": [
      {
        "t": 364.97,
        "text": "Same table tracks running total up to x"
      },
      {
        "t": 382.92,
        "text": "CDF F(x) = running total (at most x) → hits 1"
      },
      {
        "t": 389.5,
        "text": "CDF F(x) answers 'at most x' · Top reaches 1"
      }
    ],
    "beats": [
      352.23,
      361.61,
      364.97,
      382.97
    ]
  },
  {
    "t0": 397.047,
    "kind": "cards",
    "heading": "Sort the Three Names · PMF vs PDF",
    "cards": [
      {
        "t": 397.047,
        "accent": "gold",
        "tag": "PMF · DISCRETE",
        "big": "Exact Chance",
        "sub": "For things you count"
      },
      {
        "t": 408.84,
        "accent": "teal",
        "tag": "PDF · CONTINUOUS",
        "big": "Curve Height",
        "sub": "Area = chance · Total = 1"
      }
    ],
    "subBeats": [
      {
        "t": 401.61,
        "text": "PMF (Probability Mass Function) is for discrete X"
      },
      {
        "t": 405.87,
        "text": "PMF gives exact chance of each countable value"
      },
      {
        "t": 413.31,
        "text": "PDF gives curve height for continuous variables"
      },
      {
        "t": 415.49,
        "text": "Continuous probability equals area under the curve"
      },
      {
        "t": 420.02,
        "text": "PDF height ≠ probability; area gives chance"
      }
    ],
    "beats": [
      397.097,
      401.61,
      405.87,
      408.89,
      413.31,
      415.49
    ]
  },
  {
    "t0": 424.44,
    "kind": "question",
    "heading": "Quick Check · Measured Variable",
    "question": "Which gives a probability straight away for a measured variable?",
    "options": [
      {
        "k": "A",
        "text": "PDF (curve height)",
        "t": 433.82
      },
      {
        "k": "B",
        "text": "CDF (running total)",
        "t": 424.64
      }
    ],
    "hold": {
      "start": 435.74,
      "end": 440.74,
      "dur": 5.0
    },
    "answerT": 441.0,
    "correct": "B",
    "answerText": "The CDF gives probability straight away",
    "answerSub": "With a PDF you still have to find the area",
    "beats": [
      424.49,
      426.37,
      441.05,
      442.31
    ],
    "subBeats": [
      {
        "t": 426.37,
        "text": "CDF gives direct probability up to a value"
      },
      {
        "t": 442.31,
        "text": "PDF alone needs area integration for probability"
      }
    ]
  },
  {
    "t0": 445.42,
    "kind": "cards",
    "heading": "Exponential Distribution · Wait / Life",
    "cards": [
      {
        "t": 445.42,
        "accent": "gold",
        "tag": "LASTS LONGER (> t)",
        "big": "e^(−t / μ)",
        "sub": "Needs only the mean μ"
      },
      {
        "t": 473.38,
        "accent": "teal",
        "tag": "FAILS BEFORE (< t)",
        "big": "1 − e^(−t / μ)",
        "sub": "Subtract from 1"
      }
    ],
    "beats": [
      445.47,
      457.07,
      463.21
    ],
    "subBeats": [
      {
        "t": 457.07,
        "text": "Models waiting times and machine lifetimes using mean"
      },
      {
        "t": 465.0,
        "text": "P(> t) = e^(−t/mean) · P(< t) = 1 − e^(−t/mean)"
      }
    ]
  },
  {
    "t0": 476.04,
    "kind": "question",
    "heading": "Quick Check · Exponential Life",
    "question": "Mean = 1,000 hrs. P(fail < 500 hrs)? Given e^(−0.5) = 0.6065",
    "options": [
      {
        "k": "A",
        "text": "0.6065 (60.7%)",
        "t": 481.38
      },
      {
        "k": "B",
        "text": "0.3935 (39.4%)",
        "t": 487.166
      }
    ],
    "hold": {
      "start": 488.443,
      "end": 500.443,
      "dur": 12.0
    },
    "answerT": 500.443,
    "correct": "B",
    "answerText": "0.3935 (about 39%, not 50%)",
    "answerSub": "500 ÷ 1,000 = 0.5 → 1 − 0.6065 = 0.3935",
    "beats": [
      476.09,
      500.493,
      504.4,
      509.47
    ],
    "subBeats": [
      {
        "t": 504.4,
        "text": "1 − 0.6065 = 0.3935 (chance it fails early)"
      },
      {
        "t": 509.47,
        "text": "Answer is 39.4%, not 60.7% (survival chance)"
      }
    ]
  }
];
