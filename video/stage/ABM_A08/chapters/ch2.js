window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[2] = [
  {
    "t0": 287.76,
    "kind": "cards",
    "heading": "Karl Pearson's Skewness (Mode Form)",
    "cards": [
      {
        "t": 301.46,
        "accent": "gold",
        "tag": "UNIT-FREE FORMULA",
        "big": "(Mean − Mode) ÷ SD",
        "sub": "Strips rupees or %"
      },
      {
        "t": 315.28,
        "accent": "teal",
        "tag": "SIGN RULE",
        "big": "+ / − / 0",
        "sub": "Mean > Mode → + · < → −"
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
    "given": "Mean = ₹36L · Mode = ₹30L · SD = ₹8L",
    "steps": [
      {
        "t": 348.16,
        "label": "Mean − Mode",
        "val": "36 − 30 = 6"
      },
      {
        "t": 355.68,
        "label": "Divide by SD",
        "val": "6 ÷ 8 = +0.75"
      },
      {
        "t": 364.8,
        "label": "Tilt",
        "val": "Positively skewed"
      },
      {
        "t": 379.18,
        "label": "Back-check",
        "val": "0.75 × 8 + 30 = 36"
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
          "k": "-"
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
      ]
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
      "dur": 10.0
    },
    "answerT": 408.88,
    "correct": "1",
    "answerText": "Sk = −0.50 · Negatively skewed",
    "answerSub": "(40 − 46) ÷ 12 = −6 ÷ 12 = −0.50",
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
    ]
  },
  {
    "t0": 438.16,
    "kind": "cards",
    "heading": "Bimodal Series · Median Form",
    "cards": [
      {
        "t": 453.26,
        "accent": "gold",
        "tag": "ILL-DEFINED MODE",
        "big": "3(Mean − Med) ÷ SD",
        "sub": "Always between −3 and +3"
      },
      {
        "t": 475.3,
        "accent": "coral",
        "tag": "CALCULATOR RULE",
        "big": "Subtract First, Hit =",
        "sub": "Then × 3, then ÷ SD"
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
        "text": "Bounds of median skewness: −3 to +3"
      }
    ]
  },
  {
    "t0": 482.16,
    "kind": "calcSum",
    "heading": "Worked Sum · Median Form (Forward)",
    "given": "Mean = ₹54L · Median = ₹51L · SD = ₹9L",
    "steps": [
      {
        "t": 493.2,
        "label": "Step 1",
        "val": "54 − 51 = 3"
      },
      {
        "t": 497.42,
        "label": "Step 2",
        "val": "3 × 3 = 9"
      },
      {
        "t": 499.92,
        "label": "Step 3",
        "val": "9 ÷ 9 = +1.00 (Right)"
      }
    ]
  },
  {
    "t0": 506.08,
    "kind": "calcSum",
    "heading": "Back-Solving the Missing Mean",
    "given": "Sk = +0.5 · Median = 64 · SD = 12 → Mean = ?",
    "steps": [
      {
        "t": 528.84,
        "label": "Undo ÷ SD",
        "val": "0.5 × 12 = 6"
      },
      {
        "t": 538.48,
        "label": "Undo × 3",
        "val": "6 ÷ 3 = +2"
      },
      {
        "t": 546.28,
        "label": "Add Median",
        "val": "64 + 2 = 66"
      },
      {
        "t": 547.82,
        "label": "Back-check",
        "val": "3 × (66 − 64) ÷ 12 = +0.5"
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
      ]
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
        "text": "Positive skew: Mean 66 sits above Median 64"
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
      "dur": 12.0
    },
    "answerT": 591.28,
    "correct": "1",
    "answerText": "Mean = 48",
    "answerSub": "−0.6 × 10 = −6 → ÷ 3 = −2 → 50 − 2 = 48",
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
    ]
  }
];
