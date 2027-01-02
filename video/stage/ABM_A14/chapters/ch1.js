window.ABM_A14_CHAPTERS = window.ABM_A14_CHAPTERS || {};
window.ABM_A14_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "calcSum",
    "heading": "Homework Check · Value at Risk",
    "given": {
      "t": 0.5,
      "text": "Welcome · Quick homework check",
      "cues": [
        {
          "t": 7.06,
          "text": "Last class: Value at Risk (VaR)"
        },
        {
          "t": 12.62,
          "text": "1-day 95% VaR = ₹40 L · Find 4-day VaR"
        }
      ]
    },
    "steps": [
      {
        "t": 24.68,
        "text": "Scale by √Time → √4 = 2",
        "tone": "gold"
      },
      {
        "t": 28.8,
        "text": "₹40 L × 2 = ₹80 L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 32.86,
    "kind": "question",
    "heading": "Gomti Bank, Lucknow · Front-Drawer Trap",
    "question": "Gomti Bank · 2,000 active loan files",
    "revealAt": 72.2,
    "answer": "Not a fair mirror of all 2,000 loans",
    "answerTone": "coral",
    "hold": {
      "start": 66.98,
      "end": 71.98,
      "dur": 5
    },
    "question2": "Audit order: inspect 100 of 2,000 files",
    "question2At": 37.28,
    "question3": "Farooq grabs first 100 from front drawer",
    "question3At": 49.8,
    "question4": "Look at Farooq's stack of 100 files.",
    "question4At": 60.06,
    "question5": "Real danger with front-drawer files?",
    "question5At": 62,
    "aCues": [
      {
        "t": 76.8,
        "text": "Front drawer = oldest, newest, or 1 scheme"
      },
      {
        "t": 84.32,
        "text": "Skews average & error rate; rest invisible"
      }
    ]
  },
  {
    "t0": 95.02,
    "kind": "cards",
    "heading": "Census vs Sample",
    "cards": [
      {
        "t": 95.02,
        "label": "Census (All N)",
        "big": "2,000 Files",
        "sub": "Unbiased sample & SE today",
        "tone": "gold",
        "cues": [
          {
            "t": 107.72,
            "text": "Why 100 instead of 2,000?"
          },
          {
            "t": 112.54,
            "text": "Checks every unit (Census)"
          },
          {
            "t": 117.8,
            "text": "0 sampling error · high cost"
          }
        ]
      },
      {
        "t": 125.78,
        "label": "Sample (Size n)",
        "big": "100 Files",
        "sub": "Subset n estimates N",
        "tone": "teal",
        "highlightAt": 125.78,
        "cues": [
          {
            "t": 133.4,
            "text": "Saves time, accurate if clean"
          }
        ]
      }
    ]
  },
  {
    "t0": 138.54,
    "kind": "question",
    "heading": "Sampling vs Non-Sampling Error",
    "question": "Watch one quiet trap on errors",
    "revealAt": 177.96,
    "answer": "Sampling error = 0 · Non-sampling stays",
    "answerTone": "teal",
    "hold": {
      "start": 169.96,
      "end": 177.96,
      "dur": 8
    },
    "question2": "Sampling error = sample vs true value",
    "question2At": 141,
    "question3": "Non-sampling: bad entry, forms, bias",
    "question3At": 149.82,
    "question4": "Bigger sample does NOT fix non-sampling",
    "question4At": 157.6,
    "question5": "Check all 2,000 files: which error = 0?",
    "question5At": 161,
    "aCues": [
      {
        "t": 182.8,
        "text": "E.g. misreading a sanction amount"
      }
    ]
  },
  {
    "t0": 188.46,
    "kind": "cards",
    "heading": "Simple Random Sampling (SRS)",
    "cards": [
      {
        "t": 188.46,
        "label": "Probability",
        "big": "Equal Chance",
        "sub": "Known, non-zero chance",
        "tone": "gold",
        "cues": [
          {
            "t": 202.3,
            "text": "Purest method: SRS"
          },
          {
            "t": 209,
            "text": "Every account: equal chance"
          },
          {
            "t": 218.36,
            "text": "Number 1–2,000 · RNG picks 100"
          }
        ]
      },
      {
        "t": 228.38,
        "label": "2 Ways & Catch",
        "big": "WR vs WOR",
        "sub": "With vs Without Replacement",
        "tone": "teal",
        "highlightAt": 228.38,
        "cues": [
          {
            "t": 236.5,
            "text": "WOR: no borrower checked twice"
          },
          {
            "t": 244.82,
            "text": "Zero bias · Needs full frame"
          },
          {
            "t": 256.5,
            "text": "Travel costly across villages"
          }
        ]
      }
    ]
  },
  {
    "t0": 266.12,
    "kind": "calcSum",
    "heading": "Systematic Sampling · Gomti Bank",
    "given": {
      "t": 266.12,
      "text": "Ordered register: 1 to 2,000",
      "cues": [
        {
          "t": 276.9,
          "text": "Use Systematic Sampling"
        },
        {
          "t": 281,
          "text": "Interval k = N ÷ n"
        }
      ]
    },
    "steps": [
      {
        "t": 290.7,
        "text": "Gomti Bank interval:",
        "text2": "N = 2,000, n = 100",
        "text2At": 294,
        "text3": "2,000 ÷ 100 =",
        "text3At": 299,
        "tone": "gold"
      },
      {
        "t": 303.64,
        "text": "k = 20",
        "text2": "Check: 20 × 100 = 2,000 ✓",
        "text2At": 306.5,
        "tone": "teal"
      },
      {
        "t": 314.16,
        "text": "Key step in Systematic:",
        "text2": "Do NOT start at file #1",
        "text2At": 320,
        "text3": "Pick random start in 1..20",
        "text3At": 323,
        "tone": "neutral"
      },
      {
        "t": 329.66,
        "text": "Start = 7 → 7, 27, 47, 67…",
        "text2": "Up to 1,987 → 100 files",
        "text2At": 340.5,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 348.92,
    "kind": "calcSum",
    "heading": "Your Turn · Systematic Sampling",
    "given": {
      "t": 348.92,
      "text": "Your turn on the calculator:",
      "cues": [
        {
          "t": 351.5,
          "text": "N = 1,500 · n = 60 · Random start = 12"
        }
      ]
    },
    "prompt": {
      "t": 361,
      "text": "Find k and first 3 file numbers",
      "until": 382.06
    },
    "steps": [
      {
        "t": 382.06,
        "text": "Check steps:",
        "text2": "1,500 ÷ 60 = 25 (k = 25)",
        "text2At": 384.2,
        "text3": "Check: 25 × 60 = 1,500 ✓",
        "text3At": 390,
        "tone": "gold"
      },
      {
        "t": 394.06,
        "text": "Start 12 + 25 → 12, 37, 62",
        "text2": "k = 25 · Files 12, 37, 62 ✓",
        "text2At": 401.2,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 366.76,
      "end": 381.76,
      "dur": 15
    }
  },
  {
    "t0": 406.16,
    "kind": "cards",
    "heading": "Systematic Trap · Periodicity",
    "cards": [
      {
        "t": 406.16,
        "label": "Hidden Risk",
        "big": "Periodicity",
        "sub": "Watch the hidden trap",
        "tone": "coral",
        "cues": [
          {
            "t": 409,
            "text": "Fast & evenly spread picks"
          },
          {
            "t": 415.2,
            "text": "Cycle matching k ruins sample"
          }
        ]
      },
      {
        "t": 424.2,
        "label": "Branch Example",
        "big": "Every 7th Day",
        "sub": "Lands only on Mondays!",
        "tone": "gold",
        "highlightAt": 424.2,
        "cues": [
          {
            "t": 436.2,
            "text": "Hits same slot → no balance"
          }
        ]
      }
    ]
  }
];
