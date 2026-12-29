window.C06_CHAPTERS = window.C06_CHAPTERS || {};
window.C06_CHAPTERS[5] = [
  {
    "t0": 828.819,
    "kind": "question",
    "heading": "Portfolio Warm-Up · Mental Shortcut",
    "question": "₹1 crore bond with MD 6: what is its BPV?",
    "options": [
      {
        "t": 828.819,
        "text": "₹600 / bp",
        "correct": false
      },
      {
        "t": 835.359,
        "text": "₹6,000 / bp",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 841.899,
    "answer": "₹6,000 / bp  (₹1,000 × 6)",
    "answer2": "Now Scale Up to a Full Portfolio",
    "answer2At": 842.779,
    "answerTone": "gold",
    "hold": {
      "start": 837.509,
      "end": 841.509,
      "dur": 4.0
    }
  },
  {
    "t0": 847.539,
    "kind": "cards",
    "heading": "Portfolio Risk · Two Core Rules",
    "cards": [
      {
        "t": 847.539,
        "label": "Portfolio MD",
        "big": "Σ (wᵢ × MDᵢ)",
        "sub": "MV-weighted, never plain avg",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 855.279,
        "label": "Portfolio BPV",
        "big": "Σ BPVᵢ",
        "sub": "Built-in cross-check",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 862.419,
    "kind": "list",
    "heading": "5-Part Case · ₹10 Crore G-Sec Desk (Step 1)",
    "items": [
      {
        "t": 867.679,
        "text": "Bond X · ₹5 cr · MD 2.4  (Weight 0.50)",
        "tone": "teal"
      },
      {
        "t": 871.199,
        "text": "Bond Y · ₹3 cr · MD 5.0  (Weight 0.30)",
        "tone": "teal"
      },
      {
        "t": 874.359,
        "text": "Bond Z · ₹2 cr · MD 8.0  (Weight 0.20)",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 877.579,
      "text": "Weights out of ₹10 cr: 0.5 · 0.3 · 0.2",
      "tone": "gold"
    }
  },
  {
    "t0": 885.419,
    "kind": "calcSum",
    "heading": "Case Step 2 · Portfolio Modified Duration",
    "given": {
      "t": 885.419,
      "text": "Weights: X 0.5 (2.4) · Y 0.3 (5.0) · Z 0.2 (8.0)"
    },
    "prompt": {
      "t": 886.219,
      "until": 903.984,
      "text": "Multiply each weight by MD and sum"
    },
    "steps": [
      {
        "t": 903.984,
        "text": "X: 0.5 × 2.4 = 1.2  ·  Y: 0.3 × 5.0 = 1.5",
        "tone": "teal"
      },
      {
        "t": 912.039,
        "text": "Z: 0.2 × 8.0 = 1.6  →  Total MD = 4.30",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 903.984,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 904.849,
          "k": "1"
        },
        {
          "t": 905.401,
          "k": "."
        },
        {
          "t": 905.952,
          "k": "2"
        },
        {
          "t": 906.504,
          "k": "+"
        },
        {
          "t": 907.056,
          "k": "1"
        },
        {
          "t": 907.607,
          "k": "."
        },
        {
          "t": 908.159,
          "k": "5"
        },
        {
          "t": 912.039,
          "k": "+"
        },
        {
          "t": 912.839,
          "k": "1"
        },
        {
          "t": 913.639,
          "k": "."
        },
        {
          "t": 914.439,
          "k": "6"
        },
        {
          "t": 915.239,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 891.749,
      "end": 903.749,
      "dur": 12.0
    }
  },
  {
    "t0": 919.159,
    "kind": "calcSum",
    "heading": "Case Step 3 · Portfolio BPV & Cross-Check",
    "given": {
      "t": 919.159,
      "text": "MV = ₹10 Crore · Portfolio MD = 4.30"
    },
    "prompt": {
      "t": 925.299,
      "until": 937.344,
      "text": "10 cr × 4.3 × 0.0001"
    },
    "steps": [
      {
        "t": 937.344,
        "text": "Portfolio BPV = ₹43,000 / bp",
        "tone": "gold"
      },
      {
        "t": 940.119,
        "text": "12,000 + 15,000 + 16,000 = 43,000",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 942.799,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 942.799,
          "k": "1"
        },
        {
          "t": 943.021,
          "k": "2"
        },
        {
          "t": 943.244,
          "k": "0"
        },
        {
          "t": 943.466,
          "k": "0"
        },
        {
          "t": 943.688,
          "k": "0"
        },
        {
          "t": 943.911,
          "k": "+"
        },
        {
          "t": 944.133,
          "k": "1"
        },
        {
          "t": 944.355,
          "k": "5"
        },
        {
          "t": 944.578,
          "k": "0"
        },
        {
          "t": 944.8,
          "k": "0"
        },
        {
          "t": 945.023,
          "k": "0"
        },
        {
          "t": 945.245,
          "k": "+"
        },
        {
          "t": 945.467,
          "k": "1"
        },
        {
          "t": 945.69,
          "k": "6"
        },
        {
          "t": 945.912,
          "k": "0"
        },
        {
          "t": 946.134,
          "k": "0"
        },
        {
          "t": 946.357,
          "k": "0"
        },
        {
          "t": 946.579,
          "k": "="
        }
      ],
      "layoutT": 937.344
    },
    "hold": {
      "start": 927.109,
      "end": 937.109,
      "dur": 10.0
    }
  },
  {
    "t0": 948.799,
    "kind": "calcSum",
    "heading": "Case Step 4 · +30 bps Rupee Loss",
    "given": {
      "t": 948.799,
      "text": "BPV ₹43,000 / bp · Yields +30 bps"
    },
    "prompt": {
      "t": 952.759,
      "until": 960.159,
      "text": "Find approximate rupee loss"
    },
    "steps": [
      {
        "t": 960.159,
        "text": "43,000 × 30 = ₹12,90,000 loss",
        "tone": "rose"
      }
    ],
    "calc": {
      "t": 960.159,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 960.159,
          "k": "4"
        },
        {
          "t": 960.504,
          "k": "3"
        },
        {
          "t": 960.849,
          "k": "0"
        },
        {
          "t": 961.194,
          "k": "0"
        },
        {
          "t": 961.539,
          "k": "0"
        },
        {
          "t": 961.884,
          "k": "×"
        },
        {
          "t": 962.229,
          "k": "3"
        },
        {
          "t": 962.574,
          "k": "0"
        },
        {
          "t": 962.919,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 954.909,
      "end": 959.909,
      "dur": 5.0
    }
  },
  {
    "t0": 964.519,
    "kind": "calcSum",
    "heading": "Case Step 5 · Swap Bond Z for 91-Day T-Bill",
    "given": {
      "t": 964.519,
      "text": "Z (weight 0.2, MD 8) → T-Bill MD 0.25"
    },
    "prompt": {
      "t": 972.659,
      "until": 983.499,
      "text": "X gives 1.2 · Y gives 1.5 · New MD = ?"
    },
    "steps": [
      {
        "t": 983.499,
        "text": "New Portfolio MD = 2.75",
        "tone": "gold"
      },
      {
        "t": 985.239,
        "text": "1.20 + 1.50 + (0.2 × 0.25 = 0.05)",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 983.499,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 985.239,
          "k": "1"
        },
        {
          "t": 985.994,
          "k": "."
        },
        {
          "t": 986.749,
          "k": "2"
        },
        {
          "t": 987.503,
          "k": "+"
        },
        {
          "t": 988.258,
          "k": "1"
        },
        {
          "t": 989.013,
          "k": "."
        },
        {
          "t": 989.767,
          "k": "5"
        },
        {
          "t": 990.522,
          "k": "+"
        },
        {
          "t": 991.277,
          "k": "0"
        },
        {
          "t": 992.032,
          "k": "."
        },
        {
          "t": 992.786,
          "k": "0"
        },
        {
          "t": 993.541,
          "k": "5"
        },
        {
          "t": 994.296,
          "k": "="
        }
      ],
      "layoutT": 983.499
    },
    "hold": {
      "start": 975.249,
      "end": 983.249,
      "dur": 8.0
    }
  },
  {
    "t0": 995.896,
    "kind": "cards",
    "heading": "Immunisation & Market-Risk Capital",
    "cards": [
      {
        "t": 995.896,
        "label": "Immunisation",
        "big": "Match Horizon",
        "sub": "Keep D = 2 yrs & rebalance",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1008.659,
        "label": "RBI Capital Link",
        "big": "Same MD Logic",
        "sub": "Trims hike risk",
        "sub2": "Market-risk capital",
        "sub2At": 1012.079,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1020.279,
    "kind": "list",
    "heading": "Half-Yearly Case · Step 1: Bond Price (₹5 cr FV)",
    "items": [
      {
        "t": 1020.279,
        "text": "2-Yr G-Sec · 8% semi-annual · 6% YTM",
        "tone": "gold"
      },
      {
        "t": 1031.159,
        "text": "Per ₹100: Cpn ₹4 · Yield 3% · 4 periods",
        "text2": "÷ 1.03 once, twice, 3 and 4 times",
        "text2At": 1039.679,
        "tone": "teal"
      },
      {
        "t": 1061.159,
        "text": "PVs: 3.88 · 3.77 · 3.66 · 92.40",
        "text2": "Total Bond Price = ₹103.72",
        "text2At": 1069.119,
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1042.519,
      "text": "Pause & find total bond price",
      "text2": "Price = ₹103.72 per ₹100",
      "text2At": 1069.119,
      "tone": "gold"
    },
    "hold": {
      "start": 1045.879,
      "end": 1060.879,
      "dur": 15.0
    }
  },
  {
    "t0": 1072.779,
    "kind": "calcSum",
    "heading": "Half-Yearly Case · Step 2: Macaulay Duration",
    "given": {
      "t": 1072.779,
      "text": "PVs: 3.88 · 3.77 · 3.66 · 92.40",
      "text2": "Price ₹103.72",
      "text2At": 1109.0
    },
    "prompt": {
      "t": 1082.239,
      "until": 1099.699,
      "text": "× 1, 2, 3, 4 · ÷ 103.72 · ÷ 2 = ? years"
    },
    "steps": [
      {
        "t": 1099.699,
        "text": "3.88 + 7.54 + 10.98 + 369.61 = 392.00",
        "tone": "teal"
      },
      {
        "t": 1109.959,
        "text": "392 ÷ 103.72 = 3.78 half-years",
        "tone": "teal"
      },
      {
        "t": 1114.5,
        "text": "3.78 ÷ 2 = 1.89 years",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1109.959,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1109.959,
          "k": "3"
        },
        {
          "t": 1110.449,
          "k": "9"
        },
        {
          "t": 1110.939,
          "k": "2"
        },
        {
          "t": 1111.429,
          "k": "÷"
        },
        {
          "t": 1111.919,
          "k": "1"
        },
        {
          "t": 1112.409,
          "k": "0"
        },
        {
          "t": 1112.899,
          "k": "3"
        },
        {
          "t": 1113.389,
          "k": "."
        },
        {
          "t": 1113.879,
          "k": "7"
        },
        {
          "t": 1114.369,
          "k": "2"
        },
        {
          "t": 1114.859,
          "k": "÷"
        },
        {
          "t": 1115.349,
          "k": "2"
        },
        {
          "t": 1115.839,
          "k": "="
        }
      ],
      "layoutT": 1099.699
    },
    "hold": {
      "start": 1084.429,
      "end": 1099.429,
      "dur": 15.0
    }
  },
  {
    "t0": 1117.439,
    "kind": "question",
    "heading": "Half-Yearly Case · Step 3: Modified Duration",
    "question": "Which number divides 1.89 to get Modified Duration?",
    "options": [
      {
        "t": 1117.439,
        "text": "1.03",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1120.359,
        "text": "1.06",
        "correct": false
      }
    ],
    "revealAt": 1126.219,
    "answer": "1.89 ÷ 1.03 = 1.83",
    "answer2": "Trap: 1.89 ÷ 1.06 = 1.78",
    "answer2At": 1132.579,
    "answerTone": "gold",
    "hold": {
      "start": 1122.219,
      "end": 1126.219,
      "dur": 4.0
    }
  },
  {
    "t0": 1137.619,
    "kind": "calcSum",
    "heading": "Half-Yearly Case · Step 4: MV, BPV & Loss",
    "given": {
      "t": 1137.619,
      "text": "FV ₹5 cr · ₹103.72 · MD 1.83 · +40 bps"
    },
    "prompt": {
      "t": 1146.879,
      "until": 1162.219,
      "text": "On market value: BPV = ? · Loss = ?"
    },
    "steps": [
      {
        "t": 1162.219,
        "text": "MV = 5 cr × 103.72 ÷ 100 ≈ ₹5.19 crore",
        "tone": "teal"
      },
      {
        "t": 1169.939,
        "text": "5.19 cr × 1.83 × 0.0001 ≈ ₹9,500",
        "tone": "teal"
      },
      {
        "t": 1177.679,
        "text": "Loss = ₹9,500 × 40 bps ≈ ₹3,80,000",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1169.939,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1169.939,
          "k": "5"
        },
        {
          "t": 1170.319,
          "k": "1"
        },
        {
          "t": 1170.698,
          "k": "9"
        },
        {
          "t": 1171.078,
          "k": "0"
        },
        {
          "t": 1171.457,
          "k": "0"
        },
        {
          "t": 1171.837,
          "k": "0"
        },
        {
          "t": 1172.216,
          "k": "0"
        },
        {
          "t": 1172.596,
          "k": "0"
        },
        {
          "t": 1172.975,
          "k": "×"
        },
        {
          "t": 1173.355,
          "k": "1"
        },
        {
          "t": 1173.734,
          "k": "."
        },
        {
          "t": 1174.113,
          "k": "8"
        },
        {
          "t": 1174.493,
          "k": "3"
        },
        {
          "t": 1174.872,
          "k": "×"
        },
        {
          "t": 1175.252,
          "k": "0"
        },
        {
          "t": 1175.631,
          "k": "."
        },
        {
          "t": 1176.011,
          "k": "0"
        },
        {
          "t": 1176.39,
          "k": "0"
        },
        {
          "t": 1176.77,
          "k": "0"
        },
        {
          "t": 1177.149,
          "k": "1"
        },
        {
          "t": 1177.529,
          "k": "="
        },
        {
          "t": 1177.679,
          "k": "×"
        },
        {
          "t": 1178.909,
          "k": "4"
        },
        {
          "t": 1180.139,
          "k": "0"
        },
        {
          "t": 1181.369,
          "k": "="
        }
      ],
      "layoutT": 1162.219
    },
    "hold": {
      "start": 1149.839,
      "end": 1161.839,
      "dur": 12.0
    }
  }
];
