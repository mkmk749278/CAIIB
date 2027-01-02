window.ABM_A21_CHAPTERS = window.ABM_A21_CHAPTERS || {};
window.ABM_A21_CHAPTERS[2] = [
  {
    "kind": "question",
    "heading": "Your Turn: Gold-Loan SI & Deseasonalise",
    "question": "Q1: 60, 68 | Q2: 72, 80 | Q3: 92, 100 | Q4: 80, 88",
    "question2": "Find Q3 SI (simple avg) & deseasonalise ₹ 144 crore",
    "question2At": 436.5,
    "question3": "Pause if you need longer",
    "question3At": 446.24,
    "hold": {
      "start": 448.02,
      "end": 463.02,
      "dur": 15.0
    },
    "revealAt": 465.06,
    "answer": "Means: Q1 64, Q2 76, Q3 96, Q4 84",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 482.6,
        "text": "Grand avg: 320 / 4 = 80"
      },
      {
        "t": 493.42,
        "text": "Q3 SI: 96 / 80 × 100 = 120"
      },
      {
        "t": 504.56,
        "text": "Deseasonalised: 144 / 120 × 100 = ₹ 120 crore"
      }
    ],
    "t0": 419.82,
    "t1": 520.08
  },
  {
    "kind": "list",
    "heading": "Annual Target to Fair Quarterly Quotas",
    "items": [
      {
        "t": 520.08,
        "text": "Kalpana sets ₹ 480 crore annual retail target",
        "tone": "gold"
      },
      {
        "t": 527.92,
        "text": "Equal ₹ 120 crore split fails Q1, coasts Q3",
        "tone": "teal"
      },
      {
        "t": 543.94,
        "text": "Quota = (Annual / 4) × (SI / 100)",
        "tone": "coral"
      },
      {
        "t": 556.76,
        "text": "Round SIs: 80, 95, 120, 105; avg = ₹ 120 crore",
        "tone": "gold"
      }
    ],
    "t0": 520.08,
    "t1": 573.84
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow Quarterly Quotas (₹ 480 crore)",
    "given": {
      "t": 573.84,
      "text": "Multiply ₹ 120 crore by each SI / 100"
    },
    "steps": [
      {
        "t": 578.58,
        "text": "Q1: 120 × 80 / 100 = ₹ 96 crore",
        "tone": "teal"
      },
      {
        "t": 584.52,
        "text": "Q2: 120 × 95 / 100 = ₹ 114 crore",
        "tone": "teal"
      },
      {
        "t": 591.94,
        "text": "Q3: 120 × 120 / 100 = ₹ 144 crore",
        "tone": "teal"
      },
      {
        "t": 599.66,
        "text": "Q4: 120 × 105 / 100 = ₹ 126 crore",
        "tone": "gold"
      }
    ],
    "t0": 573.84,
    "t1": 618.5
  },
  {
    "kind": "question",
    "heading": "Your Turn: Q4 Deposit Quota",
    "question": "Divide to strip season; multiply to build quota",
    "question2": "Annual deposit target: ₹ 600 crore; Q4 SI = 115",
    "question2At": 630.86,
    "question3": "What is the branch's Q4 deposit quota?",
    "question3At": 639.36,
    "hold": {
      "start": 642.5,
      "end": 657.5,
      "dur": 15.0
    },
    "revealAt": 657.92,
    "answer": "Average quarter: 600 / 4 = ₹ 150 crore",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 663.44,
        "text": "150 × 115 / 100 = ₹ 172.50 crore"
      }
    ],
    "t0": 618.5,
    "t1": 676.69
  },
  {
    "kind": "list",
    "heading": "Irregular Variation (I)",
    "items": [
      {
        "t": 676.69,
        "text": "Leftover after removing T, S, and C",
        "tone": "gold"
      },
      {
        "t": 688.81,
        "text": "Additive: I = Y - (T + S + C)",
        "tone": "teal"
      },
      {
        "t": 698.47,
        "text": "Multiplicative: I = Y / (T × S × C)",
        "tone": "coral"
      },
      {
        "t": 709.03,
        "text": "Shocks (flood, strike, quake): never forecast",
        "tone": "gold"
      }
    ],
    "t0": 676.69,
    "t1": 722.41
  },
  {
    "kind": "cards",
    "heading": "Seasonal vs Cyclical vs Irregular",
    "cards": [
      {
        "t": 722.41,
        "label": "",
        "big": "Seasonal",
        "tone": "teal",
        "sub": "Past papers: check the calendar",
        "sub2": "Repeats within 1 year (monsoon, Diwali)",
        "sub2At": 727.95
      },
      {
        "t": 735.67,
        "label": "",
        "big": "Cyclical",
        "tone": "gold",
        "sub": "Multi-year economic booms & slowdowns"
      },
      {
        "t": 741.09,
        "label": "",
        "big": "Irregular",
        "tone": "coral",
        "sub": "No warning; need not repeat"
      }
    ],
    "t0": 722.41,
    "t1": 745.97
  },
  {
    "kind": "question",
    "heading": "Quick Check: Which Component?",
    "question": "Quick check by ear",
    "question2": "Heat-stroke spike every May; gift-card spike every October",
    "question2At": 747.33,
    "question3": "Which time-series component is this?",
    "question3At": 756.73,
    "hold": {
      "start": 761.087,
      "end": 766.09,
      "dur": 5.0
    },
    "revealAt": 766.63,
    "answer": "Seasonal variation (fixed annual cycle)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 772.83,
        "text": "Never call it cyclical just for ups & downs"
      }
    ],
    "t0": 745.97,
    "t1": 779.45
  },
  {
    "kind": "list",
    "heading": "Single Exponential Smoothing",
    "items": [
      {
        "t": 779.45,
        "text": "Next-month logins without 10 years of history",
        "tone": "gold"
      },
      {
        "t": 791.75,
        "text": "Blends latest actual (D) & forecast (F) via alpha",
        "tone": "teal"
      },
      {
        "t": 805.21,
        "text": "F(next) = alpha × D + (1 - alpha) × F",
        "tone": "coral"
      },
      {
        "t": 819.51,
        "text": "Same as: F + alpha × (D - F) error correction",
        "tone": "gold"
      }
    ],
    "t0": 779.45,
    "t1": 837.33
  },
  {
    "kind": "cards",
    "heading": "Smoothing Constant (Alpha)",
    "cards": [
      {
        "t": 837.33,
        "label": "",
        "big": "Small alpha",
        "tone": "teal",
        "sub": "Weights shrink each step back",
        "sub2": "alpha = 0.10 -> smoother line",
        "sub2At": 858.11,
        "sub3": "90% old forecast, 10% new bump",
        "sub3At": 860.73
      },
      {
        "t": 848.99,
        "label": "",
        "big": "Big alpha",
        "tone": "coral",
        "sub": "alpha = 0.90 chases noise",
        "sub2": "90% reacts to latest month",
        "sub2At": 870.09,
        "sub3": "Small smooths; big chases latest",
        "sub3At": 877.09
      }
    ],
    "t0": 837.33,
    "t1": 884.15
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow Logins (alpha = 0.30, F1 = 100)",
    "given": {
      "t": 884.15,
      "text": "Actuals D: 110, 104, 116; 1 - alpha = 0.70"
    },
    "steps": [
      {
        "t": 905.61,
        "text": "F2: 0.30(110) + 0.70(100) = 103.00",
        "tone": "teal"
      },
      {
        "t": 921.61,
        "text": "F3: 0.30(104) + 0.70(103) = 103.30",
        "tone": "teal"
      },
      {
        "t": 939.27,
        "text": "F4: 0.30(116) + 0.70(103.30) = 107.11",
        "tone": "teal"
      },
      {
        "t": 959.07,
        "text": "Check: 103.30 + 0.30(12.70) = 107.11",
        "tone": "gold"
      }
    ],
    "t0": 884.15,
    "t1": 979.19
  },
  {
    "kind": "question",
    "heading": "Your Turn: Next Month's Forecast",
    "question": "Single exponential smoothing by ear",
    "question2": "alpha = 0.40; Last F = 150; Last D = 165 accounts",
    "question2At": 980.93,
    "question3": "Compute next month's forecast",
    "question3At": 991.11,
    "hold": {
      "start": 995.177,
      "end": 1013.18,
      "dur": 18.0
    },
    "revealAt": 1013.39,
    "answer": "0.40 × 165 = 66",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1018.13,
        "text": "0.60 × 150 = 90"
      },
      {
        "t": 1026.35,
        "text": "66 + 90 = 156 accounts"
      }
    ],
    "t0": 979.19,
    "t1": 1032.19
  },
  {
    "kind": "list",
    "heading": "Grading Forecasts: Error & MAD",
    "items": [
      {
        "t": 1032.19,
        "text": "Grade alpha = 0.30 with three error measures",
        "tone": "gold"
      },
      {
        "t": 1044.25,
        "text": "Forecast error e = Actual (D) - Forecast (F)",
        "tone": "teal"
      },
      {
        "t": 1060.49,
        "text": "MAD: Mean Absolute Deviation = avg(|e|)",
        "tone": "coral"
      },
      {
        "t": 1071.51,
        "text": "Original units; drop minus signs before avg",
        "tone": "gold"
      }
    ],
    "t0": 1032.19,
    "t1": 1077.79
  }
];
