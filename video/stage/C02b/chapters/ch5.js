window.C02B_CHAPTERS = window.C02B_CHAPTERS || {};
window.C02B_CHAPTERS[5] = [
  {
    "t0": 796.364,
    "kind": "question",
    "heading": "Crossing to Global Links",
    "questionAt": 800.304,
    "question": "Normal advance notice for VRR auctions?",
    "revealAt": 810.804,
    "answer": "At least 1 day",
    "answer2": "Three bridges: Domestic ↔ Global",
    "answer2At": 812.444,
    "answerTone": "gold",
    "hold": {
      "start": 806.474,
      "end": 810.474,
      "dur": 4.0
    }
  },
  {
    "t0": 818.484,
    "kind": "cards",
    "heading": "Domestic vs Global Markets",
    "cards": [
      {
        "t": 818.484,
        "label": "Domestic (₹)",
        "body": "RBI & SEBI rules",
        "tone": "gold"
      },
      {
        "t": 822.264,
        "label": "Global (24×7)",
        "body": "Global benchmarks",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 826.964,
      "text": "Bridge 1: Interest parity & FX swaps",
      "text2": "Global rates → Rupee forward premia",
      "text2At": 832.324,
      "tone": "gold"
    }
  },
  {
    "t0": 836.344,
    "kind": "cards",
    "heading": "Bridge 2 · FPI Debt Lanes",
    "cards": [
      {
        "t": 846.584,
        "label": "General",
        "big": "6% / 2%",
        "sub": "G-Secs only",
        "tone": "gold"
      },
      {
        "t": 855.284,
        "label": "FAR",
        "big": "Zero Cap",
        "sub": "Specified G-Secs",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 865.624,
        "label": "Single Access",
        "big": "Corp Bonds",
        "sub": "No cap / maturity",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foot": {
      "t": 841.264,
      "text": "4 Dec 2026 Directions · 3 clean lanes",
      "tone": "teal"
    }
  },
  {
    "t0": 874.124,
    "kind": "trap",
    "heading": "Old FPI Rules Are Gone",
    "myth": {
      "t": 874.124,
      "label": "Outdated Notes",
      "body": "15% corp cap · Retention Route open",
      "strikeAt": 881.124
    },
    "truth": {
      "t": 883.064,
      "label": "4 Dec 2026",
      "body": "Retention Route: no new money",
      "tone": "teal"
    }
  },
  {
    "t0": 891.224,
    "kind": "cards",
    "heading": "Bridge 3 · Overseas Borrowing",
    "cards": [
      {
        "t": 898.572,
        "label": "Ceiling",
        "big": "100% Tier I",
        "sub": "or $10M (higher)",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 904.764,
        "label": "Above 50%",
        "body": "Board · 12% CRAR",
        "tone": "teal"
      },
      {
        "t": 914.024,
        "label": "Tenor & Exempt",
        "body": "≥ 3-yr maturity",
        "body2": "≥ 3-yr · Export credit exempt",
        "body2At": 919.404,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 920.484,
    "kind": "calcSum",
    "heading": "Overseas Borrowing Ceiling",
    "given": {
      "t": 920.484,
      "text": "Tier I ₹420 cr · FX ₹84/$"
    },
    "steps": [
      {
        "t": 928.384,
        "text": "420 × 10 ÷ 84 = ?",
        "tone": "neutral"
      },
      {
        "t": 942.344,
        "text": "= $50 million",
        "text2": "$50M > $10M → Ceiling $50M",
        "text2At": 944.204,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 928.384,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 923.764,
          "k": "4"
        },
        {
          "t": 926.534,
          "k": "2"
        },
        {
          "t": 929.304,
          "k": "0"
        },
        {
          "t": 929.404,
          "k": "×"
        },
        {
          "t": 929.944,
          "k": "1"
        },
        {
          "t": 930.364,
          "k": "0"
        },
        {
          "t": 930.464,
          "k": "÷"
        },
        {
          "t": 931.444,
          "k": "8"
        },
        {
          "t": 932.244,
          "k": "4"
        },
        {
          "t": 942.344,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 932.344,
      "end": 942.344,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 949.324,
    "kind": "question",
    "heading": "Equities · ADRs & GDRs",
    "question": "Foreign receipts backed by Indian ₹ shares",
    "subPrompt": {
      "t": 959.384,
      "text": "Who bears the currency risk?"
    },
    "revealAt": 965.564,
    "answer": "The overseas holder",
    "answer2": "Example: $1,000 → 100 ADRs @ ₹850 (₹85/$)",
    "answer2At": 967.044,
    "answerTone": "teal",
    "hold": {
      "start": 961.364,
      "end": 965.364,
      "dur": 4.0
    }
  },
  {
    "t0": 975.364,
    "kind": "calcSum",
    "heading": "ADR Currency Risk · Sum",
    "given": {
      "t": 975.364,
      "text": "Start: $1,000 · Share ₹850 · FX ₹85/$"
    },
    "steps": [
      {
        "t": 976.124,
        "text": "Share +6% → ₹901 · FX → ₹91/$",
        "tone": "neutral"
      },
      {
        "t": 982.724,
        "text": "901 ÷ 91 × 100",
        "tone": "neutral"
      },
      {
        "t": 984.604,
        "text": "= $990.11",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 982.724,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 982.804,
          "k": "9"
        },
        {
          "t": 983.234,
          "k": "0"
        },
        {
          "t": 983.664,
          "k": "1"
        },
        {
          "t": 983.764,
          "k": "÷"
        },
        {
          "t": 984.604,
          "k": "9"
        },
        {
          "t": 985.124,
          "k": "1"
        },
        {
          "t": 985.224,
          "k": "×"
        },
        {
          "t": 984.604,
          "k": "1"
        },
        {
          "t": 985.37,
          "k": "0"
        },
        {
          "t": 986.136,
          "k": "0"
        },
        {
          "t": 984.604,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 989.764,
      "text": "Dollar loss even though share rose in Mumbai",
      "tone": "coral"
    }
  },
  {
    "t0": 993.784,
    "kind": "cards",
    "heading": "Bank Books & Exchanges",
    "cards": [
      {
        "t": 993.784,
        "label": "Treasury Books",
        "body": "HTM · AFS · FVTPL (HFT)",
        "tone": "gold"
      },
      {
        "t": 1006.564,
        "label": "Exchanges",
        "body": "Price · Liquidity · 15-min OTC",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1017.024,
    "kind": "question",
    "heading": "Global Links Check 1",
    "questionAt": 1018.944,
    "question": "FPI route with zero cap on specified G-Secs?",
    "revealAt": 1029.324,
    "answer": "Fully Accessible Route (FAR)",
    "answerTone": "teal",
    "hold": {
      "start": 1025.004,
      "end": 1029.004,
      "dur": 4.0
    }
  },
  {
    "t0": 1032.324,
    "kind": "question",
    "heading": "Global Links Check 2",
    "question": "Does export-credit borrowing count in Tier I cap?",
    "options": [
      {
        "t": 1033.104,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 1033.104,
        "text": "No",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1042.224,
    "answer": "No — export credit sits outside",
    "hold": {
      "start": 1038.014,
      "end": 1042.014,
      "dur": 4.0
    }
  },
  {
    "t0": 1045.564,
    "kind": "cards",
    "heading": "Global Links Summary",
    "cards": [
      {
        "t": 1045.564,
        "label": "FAR",
        "body": "Zero cap · G-Secs",
        "tone": "teal"
      },
      {
        "t": 1050.444,
        "label": "Single Access",
        "body": "Corp bonds",
        "tone": "gold"
      },
      {
        "t": 1052.004,
        "label": "ADRs",
        "body": "Holder bears FX",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 1054.684,
      "text": "Don't let the paper swap them",
      "tone": "gold"
    }
  }
];
