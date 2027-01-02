window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[5] = [
  {
    "t0": 927.37,
    "kind": "calcSum",
    "heading": "Smudged Mode · Missing Peak f1",
    "steps": [
      {
        "t": 927.37,
        "text": "Given: Mode=116, Class 110–120 (h=10)",
        "tone": "neutral"
      },
      {
        "t": 938.05,
        "text": "f0 = 12,  f2 = 16,  find f1",
        "tone": "teal"
      },
      {
        "t": 955.85,
        "text": "Peel L & h: (116 − 110) ÷ 10 = 0.6",
        "tone": "gold"
      },
      {
        "t": 967.89,
        "text": "Fraction: (f1 − 12) ÷ (2f1 − 28) = 0.6",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 935.87,
        "text": "Mode is printed, the peak is smudged",
        "tone": "gold"
      },
      {
        "t": 944.37,
        "text": "f0 = 12 · f2 = 16 · f1 = ?",
        "tone": "teal"
      },
      {
        "t": 952.87,
        "text": "First peel off L and h",
        "tone": "gold"
      },
      {
        "t": 961.37,
        "text": "6 ÷ 10 = 0.6",
        "tone": "teal"
      },
      {
        "t": 971.12,
        "text": "Top: f1 − 12 · Bottom: 2f1 − 28",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 981.01,
    "kind": "calcSum",
    "heading": "Solve for Missing f1",
    "steps": [
      {
        "t": 981.01,
        "text": "Setup: f1 − 12 = 0.6 × (2 f1 − 28)",
        "tone": "neutral"
      },
      {
        "t": 992,
        "text": "Open Bracket: f1 − 12 = 1.2 f1 − 16.8",
        "tone": "teal"
      },
      {
        "t": 1004.6,
        "text": "Collect Left: 16.8 − 12 = 4.8",
        "tone": "teal"
      },
      {
        "t": 1012.5,
        "text": "Collect Right: 1.2 f1 − f1 = 0.2 f1",
        "tone": "teal"
      },
      {
        "t": 1019.93,
        "text": "Result: f1 = 4.8 ÷ 0.2 = 24",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 983.8,
        "text": "Left side: f1 − 12",
        "tone": "gold"
      },
      {
        "t": 986.22,
        "text": "Right side: 0.6 × (2f1 − 28)",
        "tone": "teal"
      },
      {
        "t": 991.48,
        "text": "0.6 × 2f1 = 1.2f1 · 0.6 × 28 = 16.8",
        "tone": "gold"
      },
      {
        "t": 999.98,
        "text": "Bring −16.8 to the left: + 16.8",
        "tone": "teal"
      },
      {
        "t": 1008.62,
        "text": "16.8 − 12 = 4.8",
        "tone": "gold"
      },
      {
        "t": 1012.48,
        "text": "1.2f1 − f1 = 0.2f1",
        "tone": "teal"
      },
      {
        "t": 1020.98,
        "text": "4.8 ÷ 0.2 = 24",
        "tone": "gold"
      },
      {
        "t": 1029.48,
        "text": "24 − 12 = 12 on top",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1032,
    "kind": "cards",
    "heading": "Verify Missing f1 = 24",
    "cards": [
      {
        "t": 1032,
        "label": "Plug Back In",
        "big": "12 ÷ 20 = 0.6",
        "sub": "48 − 12 − 16 = 20",
        "tone": "teal"
      },
      {
        "t": 1035.4,
        "label": "Confirmed",
        "big": "Mode = ₹26L ✓",
        "sub": "0.6 × 10 + 20 = 26",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1043.83,
    "kind": "question",
    "heading": "Your Turn · Missing f2",
    "question": "Mode=24, 20–30 (h=10), f1=20, f0=12",
    "subPrompt": {
      "t": 1046.33,
      "text": "Find smudged succeeding frequency f2"
    },
    "hold": {
      "start": 1068.164,
      "dur": 25,
      "end": 1093.164
    },
    "foots": [
      {
        "t": 1049.88,
        "text": "Mode 24 · class 20–30 · f1 = 20",
        "tone": "gold"
      },
      {
        "t": 1058.38,
        "text": "f0 = 12, smudged f2 = ?",
        "tone": "teal"
      },
      {
        "t": 1062.76,
        "text": "Find missing f2",
        "tone": "gold"
      },
      {
        "t": 1065.74,
        "text": "Pause to calculate now",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1093.43,
    "kind": "calcSum",
    "heading": "Check · Missing f2",
    "steps": [
      {
        "t": 1093.43,
        "text": "Peel L & h: (24 − 20) ÷ 10 = 0.4",
        "tone": "teal"
      },
      {
        "t": 1100.41,
        "text": "Fraction: 8 ÷ (28 − f2) = 0.4",
        "tone": "teal"
      },
      {
        "t": 1111.33,
        "text": "Solve: 28 − f2 = 8 ÷ 0.4 = 20",
        "tone": "teal"
      },
      {
        "t": 1120.5,
        "text": "Result: f2 = 28 − 20 = 8",
        "tone": "gold",
        "result": true
      },
      {
        "t": 1128,
        "text": "Check: 20 + (8 ÷ 20) × 10 = 24 ✓",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1101.93,
        "text": "Bottom: 40 − 12 − f2 = 28 − f2",
        "tone": "gold"
      },
      {
        "t": 1110.43,
        "text": "28 − f2 = 8 ÷ 0.4",
        "tone": "teal"
      },
      {
        "t": 1118.93,
        "text": "f2 = 28 − 20 = 8",
        "tone": "gold"
      },
      {
        "t": 1124.53,
        "text": "Check: 40 − 12 − 8 = 20",
        "tone": "teal"
      },
      {
        "t": 1133.03,
        "text": "8 ÷ 20 × 10 + 20 = 24 ✓",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1137.51,
    "kind": "calcSum",
    "heading": "Smudged Median · Missing Class f",
    "steps": [
      {
        "t": 1137.51,
        "text": "Given: N=60, Med=26, 20–30, cf=18",
        "tone": "neutral"
      },
      {
        "t": 1155.75,
        "text": "(12 ÷ f) × 10 = 26 − 20 = 6",
        "tone": "teal"
      },
      {
        "t": 1169.14,
        "text": "Solve: f = 120 ÷ 6 = 20",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1142.1,
        "text": "This time the median class f is smudged",
        "tone": "gold"
      },
      {
        "t": 1150.6,
        "text": "Same habit: peel first",
        "tone": "teal"
      },
      {
        "t": 1158.4,
        "text": "26 − 20 = 6",
        "tone": "gold"
      },
      {
        "t": 1160.82,
        "text": "60 ÷ 2 − 18 = 12",
        "tone": "teal"
      },
      {
        "t": 1170.38,
        "text": "12 × 10 = 120 · 120 ÷ 6 = 20",
        "tone": "gold"
      },
      {
        "t": 1177.03,
        "text": "Check: 12 ÷ 20 × 10 + 20 = 26 ✓",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1186.79,
    "kind": "question",
    "heading": "Your Turn · Missing Preceding cf",
    "question": "N=80, Med=35, 30–40 (h=10), f=24",
    "subPrompt": {
      "t": 1189.29,
      "text": "Find missing preceding cumulative frequency cf"
    },
    "hold": {
      "start": 1203.814,
      "dur": 25,
      "end": 1228.814
    },
    "foots": [
      {
        "t": 1195.29,
        "text": "f = 24, smudged cf = ?",
        "tone": "gold"
      },
      {
        "t": 1199.12,
        "text": "Find missing preceding cf",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1229.04,
    "kind": "calcSum",
    "heading": "Check · Missing Preceding cf",
    "steps": [
      {
        "t": 1229.04,
        "text": "Peel: (35 − 30) ÷ 10 = 0.5",
        "tone": "teal"
      },
      {
        "t": 1238.55,
        "text": "40 − cf = 0.5 × 24 = 12 → cf = 28",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1237.54,
        "text": "40 − cf = 12 → cf = 28",
        "tone": "gold"
      },
      {
        "t": 1246.04,
        "text": "Check: 40 − 28 = 12",
        "tone": "teal"
      },
      {
        "t": 1248.59,
        "text": "12 ÷ 24 × 10 + 30 = 35 ✓",
        "tone": "gold"
      }
    ]
  }
];
