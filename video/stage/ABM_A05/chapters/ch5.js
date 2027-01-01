window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[5] = [
  {
    "t0": 927.37,
    "kind": "calcSum",
    "heading": "Smudged Mode · Missing Peak f1",
    "steps": [
      {
        "t": 927.37,
        "label": "Given",
        "text": "Mode=116, Class 110–120 (h=10)",
        "tone": "neutral"
      },
      {
        "t": 938.05,
        "label": "Neighbours",
        "text": "f0 = 12,  f2 = 16,  find f1",
        "tone": "teal"
      },
      {
        "t": 955.85,
        "label": "Peel L & h",
        "text": "(116 − 110) ÷ 10 = 0.6",
        "tone": "gold"
      },
      {
        "t": 967.89,
        "label": "Fraction",
        "text": "(f1 − 12) ÷ (2f1 − 28) = 0.6",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 935.87,
        "text": "Twist · Officers",
        "tone": "gold"
      },
      {
        "t": 944.37,
        "text": "Smudged · Figures",
        "tone": "teal"
      },
      {
        "t": 952.87,
        "text": "Smudged · Figures",
        "tone": "gold"
      },
      {
        "t": 961.37,
        "text": "Always · Peel",
        "tone": "teal"
      },
      {
        "t": 971.12,
        "text": "On top",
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
        "label": "Setup",
        "text": "f1 − 12 = 0.6 × (2 f1 − 28)",
        "tone": "neutral"
      },
      {
        "t": 992.0,
        "label": "Open Bracket",
        "text": "f1 − 12 = 1.2 f1 − 16.8",
        "tone": "teal"
      },
      {
        "t": 1004.6,
        "label": "Collect Left",
        "text": "16.8 − 12 = 4.8",
        "tone": "teal"
      },
      {
        "t": 1012.5,
        "label": "Collect Right",
        "text": "1.2 f1 − f1 = 0.2 f1",
        "tone": "teal"
      },
      {
        "t": 1019.93,
        "label": "Result",
        "text": "f1 = 4.8 ÷ 0.2 = 24",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 983.8,
        "text": "On the",
        "tone": "gold"
      },
      {
        "t": 986.22,
        "text": "RHS: 0.6",
        "tone": "teal"
      },
      {
        "t": 991.48,
        "text": "Expand: 1.2f1",
        "tone": "gold"
      },
      {
        "t": 999.98,
        "text": "Open · Bracket",
        "tone": "teal"
      },
      {
        "t": 1008.62,
        "text": "16.8 −",
        "tone": "gold"
      },
      {
        "t": 1012.48,
        "text": "Then move",
        "tone": "teal"
      },
      {
        "t": 1020.98,
        "text": "Basic · Calculator",
        "tone": "gold"
      },
      {
        "t": 1029.48,
        "text": "Plug · Twenty-four",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1032.0,
    "kind": "cards",
    "heading": "Verify Missing f1 = 24",
    "cards": [
      {
        "t": 1032.0,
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
      "dur": 25.0
    },
    "foots": [
      {
        "t": 1049.88,
        "text": "Mode 24 · class 20–30 · f1 = 20",
        "tone": "gold"
      },
      {
        "t": 1058.38,
        "text": "Figures · Stand · Board",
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
        "label": "Peel L & h",
        "text": "(24 − 20) ÷ 10 = 0.4",
        "tone": "teal"
      },
      {
        "t": 1100.41,
        "label": "Fraction",
        "text": "8 ÷ (28 − f2) = 0.4",
        "tone": "teal"
      },
      {
        "t": 1111.33,
        "label": "Solve",
        "text": "28 − f2 = 8 ÷ 0.4 = 20",
        "tone": "teal"
      },
      {
        "t": 1120.5,
        "label": "Result",
        "text": "f2 = 28 − 20 = 8",
        "tone": "gold",
        "result": true
      },
      {
        "t": 1128.0,
        "label": "Verify",
        "text": "Check: 20 + (8 ÷ 20) × 10 = 24 ✓",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1101.93,
        "text": "Numerator · Twenty",
        "tone": "gold"
      },
      {
        "t": 1110.43,
        "text": "Numerator · Twenty",
        "tone": "teal"
      },
      {
        "t": 1118.93,
        "text": "Since · Eight",
        "tone": "gold"
      },
      {
        "t": 1124.53,
        "text": "Check: 8",
        "tone": "teal"
      },
      {
        "t": 1133.03,
        "text": "Plug · Eight",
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
        "label": "Given",
        "text": "N=60, Med=26, 20–30, cf=18",
        "tone": "neutral"
      },
      {
        "t": 1155.75,
        "label": "Peel & Set",
        "text": "(12 ÷ f) × 10 = 26 − 20 = 6",
        "tone": "teal"
      },
      {
        "t": 1169.14,
        "label": "Solve",
        "text": "f = 120 ÷ 6 = 20",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1142.1,
        "text": "Suppose Kalpana's",
        "tone": "gold"
      },
      {
        "t": 1150.6,
        "text": "Kalpana's · Gold-loan",
        "tone": "teal"
      },
      {
        "t": 1158.4,
        "text": "Twenty-six minus",
        "tone": "gold"
      },
      {
        "t": 1160.82,
        "text": "N ÷",
        "tone": "teal"
      },
      {
        "t": 1170.38,
        "text": "f =",
        "tone": "gold"
      },
      {
        "t": 1177.03,
        "text": "Check: 12÷20×10",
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
      "dur": 25.0
    },
    "foots": [
      {
        "t": 1195.29,
        "text": "Try · One · Quick",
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
        "label": "Peel",
        "text": "(35 − 30) ÷ 10 = 0.5",
        "tone": "teal"
      },
      {
        "t": 1238.55,
        "label": "Solve",
        "text": "40 − cf = 0.5 × 24 = 12 → cf = 28",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1237.54,
        "text": "Thirty-five · Thirty",
        "tone": "gold"
      },
      {
        "t": 1246.04,
        "text": "Plug · Twenty-eight",
        "tone": "teal"
      },
      {
        "t": 1248.59,
        "text": "Check: (40−28)÷24×10+30",
        "tone": "gold"
      }
    ]
  }
];
