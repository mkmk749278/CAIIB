window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[2] = [
  {
    "t0": 287.76,
    "kind": "cards",
    "heading": "Karl Pearson's Skewness (Mode Form)",
    "cards": [
      {
        "t": 301.46,
        "big": "(Mean − Mode) ÷ SD",
        "sub": "Strips rupees or %",
        "tone": "gold",
        "label": "UNIT-FREE FORMULA"
      },
      {
        "t": 315.28,
        "big": "+ / − / 0",
        "sub": "Mean > Mode → + · < → −",
        "tone": "teal",
        "label": "SIGN RULE"
      }
    ],
    "subBeats": [
      {
        "t": 306.75,
        "text": "Dividing by SD removes rupees or %"
      },
      {
        "t": 326.68,
        "text": "Mean = Mode gives Sk = 0 (symmetrical)"
      }
    ]
  },
  {
    "t0": 327.5,
    "kind": "calcSum",
    "heading": "Worked Sum · Karl Pearson (Mode)",
    "given": {
      "t": 327.5,
      "text": "Mean = ₹36L · Mode = ₹30L · SD = ₹8L"
    },
    "steps": [
      {
        "t": 348.16,
        "text": "Mean − Mode: 36 − 30 = 6"
      },
      {
        "t": 355.68,
        "text": "Divide by SD: 6 ÷ 8 = +0.75"
      },
      {
        "t": 364.8,
        "text": "Tilt: Positively skewed"
      },
      {
        "t": 379.18,
        "text": "Back-check: 0.75 × 8 + 30 = 36"
      }
    ],
    "calc": {
      "t0": 345.54,
      "presses": [
        {
          "t": 348.16,
          "k": "3"
        },
        {
          "t": 348.61,
          "k": "6"
        },
        {
          "t": 349.06,
          "k": "−"
        },
        {
          "t": 349.51,
          "k": "3"
        },
        {
          "t": 349.96,
          "k": "0"
        },
        {
          "t": 350.41,
          "k": "="
        },
        {
          "t": 350.86,
          "k": "÷"
        },
        {
          "t": 351.31,
          "k": "8"
        },
        {
          "t": 351.76,
          "k": "="
        }
      ],
      "t": 345.54
    },
    "subBeats": [
      {
        "t": 332.35,
        "text": "Given: Mean 36L, Mode 30L, SD 8L"
      },
      {
        "t": 342.75,
        "text": "Target: Karl Pearson's Sk = ?"
      },
      {
        "t": 371.8,
        "text": "Reverse check: 0.75 × 8 = 6"
      }
    ]
  },
  {
    "t0": 382.3,
    "kind": "question",
    "heading": "Your Turn · Karl Pearson (Mode)",
    "question": "Mean ₹40L, Mode ₹46L, SD ₹12L. Find Sk & tilt.",
    "options": [
      {
        "k": "1",
        "text": "Mean = ₹40L · Mode = ₹46L",
        "t": 388.32
      },
      {
        "k": "2",
        "text": "SD = ₹12L · Sk = ?",
        "t": 392.78
      }
    ],
    "hold": {
      "start": 398.67,
      "end": 408.67,
      "dur": 10
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 394.45,
        "text": "Compute Sk and direction of tilt"
      },
      {
        "t": 409.25,
        "text": "40 − 46 = −6 on calculator"
      },
      {
        "t": 415.95,
        "text": "−6 ÷ 12 = −0.50 (negative skew)"
      },
      {
        "t": 424.98,
        "text": "Bulk sits high on right; small left tail"
      },
      {
        "t": 429.74,
        "text": "Check: 46 + (−0.50 × 12) = 46 − 6 = 40"
      }
    ],
    "revealAt": 408.88,
    "answer": "Sk = −0.50 · Negatively skewed",
    "answer2": "(40 − 46) ÷ 12 = −6 ÷ 12 = −0.50",
    "answer2At": 413.88
  },
  {
    "t0": 438.16,
    "kind": "cards",
    "heading": "Bimodal Series · Median Form",
    "cards": [
      {
        "t": 453.26,
        "big": "3(Mean − Med) ÷ SD",
        "sub": "Between −3 and +3",
        "tone": "gold",
        "label": "ILL-DEFINED MODE"
      },
      {
        "t": 475.3,
        "big": "Subtract First, Hit =",
        "sub": "Then × 3, ÷ SD",
        "tone": "coral",
        "label": "CALCULATOR RULE"
      }
    ],
    "subBeats": [
      {
        "t": 451.62,
        "text": "Empirical rule: Mean − Mode ≈ 3(Mean − Med)"
      },
      {
        "t": 454.05,
        "text": "Median form: 3(Mean − Med) ÷ SD"
      },
      {
        "t": 463.46,
        "text": "Always −3 to +3"
      }
    ]
  },
  {
    "t0": 482.16,
    "kind": "calcSum",
    "heading": "Worked Sum · Median Form (Forward)",
    "given": {
      "t": 482.16,
      "text": "Mean = ₹54L · Median = ₹51L · SD = ₹9L"
    },
    "steps": [
      {
        "t": 493.2,
        "text": "Step 1: 54 − 51 = 3"
      },
      {
        "t": 497.42,
        "text": "Step 2: 3 × 3 = 9"
      },
      {
        "t": 499.92,
        "text": "Step 3: 9 ÷ 9 = +1.00 (Right)"
      }
    ]
  },
  {
    "t0": 506.08,
    "kind": "calcSum",
    "heading": "Back-Solving the Missing Mean",
    "given": {
      "t": 506.08,
      "text": "Sk = +0.5 · Median = 64 · SD = 12 → Mean = ?"
    },
    "steps": [
      {
        "t": 528.84,
        "text": "Undo ÷ SD: 0.5 × 12 = 6"
      },
      {
        "t": 538.48,
        "text": "Undo × 3: 6 ÷ 3 = +2"
      },
      {
        "t": 546.28,
        "text": "Add Median: 64 + 2 = 66"
      },
      {
        "t": 547.82,
        "text": "3 × (66 − 64) ÷ 12 = +0.5"
      }
    ],
    "calc": {
      "t0": 522.46,
      "presses": [
        {
          "t": 524.76,
          "k": "0"
        },
        {
          "t": 525.21,
          "k": "."
        },
        {
          "t": 525.66,
          "k": "5"
        },
        {
          "t": 526.11,
          "k": "×"
        },
        {
          "t": 526.56,
          "k": "1"
        },
        {
          "t": 527.01,
          "k": "2"
        },
        {
          "t": 527.46,
          "k": "="
        },
        {
          "t": 527.91,
          "k": "÷"
        },
        {
          "t": 528.36,
          "k": "3"
        },
        {
          "t": 528.81,
          "k": "="
        },
        {
          "t": 529.26,
          "k": "+"
        },
        {
          "t": 529.71,
          "k": "6"
        },
        {
          "t": 530.16,
          "k": "4"
        },
        {
          "t": 530.61,
          "k": "="
        }
      ],
      "t": 522.46
    },
    "subBeats": [
      {
        "t": 508.64,
        "text": "Exams give Sk, Median, SD → solve for Mean"
      },
      {
        "t": 518.75,
        "text": "Work one reverse sum step by step"
      },
      {
        "t": 530.15,
        "text": "Undo formula in reverse order"
      },
      {
        "t": 555.2,
        "text": "Verify: 66 − 64 = 2 → × 3 ÷ 12 = +0.5"
      },
      {
        "t": 563.04,
        "text": "Mean 66 > Median 64 → right tail"
      }
    ]
  },
  {
    "t0": 565.44,
    "kind": "question",
    "heading": "Your Turn · Back-Solve Mean",
    "question": "Sk = −0.6, Median = 50, SD = 10. Find Mean.",
    "options": [
      {
        "k": "1",
        "text": "Sk = −0.6 · Median = 50",
        "t": 572.6
      },
      {
        "k": "2",
        "text": "SD = 10 · Mean = ?",
        "t": 576.66
      }
    ],
    "hold": {
      "start": 579.06,
      "end": 591.06,
      "dur": 12
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 591.65,
        "text": "−0.6 × 10 = −6"
      },
      {
        "t": 599.35,
        "text": "−6 ÷ 3 = −2"
      },
      {
        "t": 601.85,
        "text": "Mean = 50 − 2 = 48"
      },
      {
        "t": 610.52,
        "text": "Check: 3 × (48 − 50) ÷ 10 = −6 ÷ 10 = −0.6"
      }
    ],
    "revealAt": 591.28,
    "answer": "Mean = 48",
    "answer2": "−0.6 × 10 = −6 → ÷ 3 = −2 → 50 − 2 = 48",
    "answer2At": 596.28
  }
];
