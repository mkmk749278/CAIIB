window.C07b_CHAPTERS = window.C07b_CHAPTERS || {};
window.C07b_CHAPTERS[5] = [
  {
    "t0": 864.261,
    "kind": "cards",
    "heading": "South Bank Case · Opening HTM Book",
    "cards": [
      {
        "t": 864.261,
        "label": "Case Setup",
        "big": "Watch Bait!",
        "sub": "Ignore distractor",
        "tone": "rose"
      },
      {
        "t": 869.741,
        "label": "Opening HTM",
        "big": "₹15,000 Cr",
        "sub": "Total book ₹50,000 cr",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 878.201,
    "kind": "cards",
    "heading": "South Bank Case · Sales & Repo",
    "cards": [
      {
        "t": 878.201,
        "label": "Sold",
        "big": "₹450 · ₹300",
        "sub": "To RBI · Downgraded",
        "tone": "teal"
      },
      {
        "t": 886.821,
        "label": "Sold · Lent in repo",
        "big": "₹520 · ₹400",
        "sub": "For cash · Repo",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 893.961,
    "kind": "calcSum",
    "heading": "South Bank · Step 1: HTM Limit",
    "given": {
      "t": 893.961,
      "text": "Opening HTM ₹15,000 crore"
    },
    "prompt": {
      "t": 893.961,
      "until": 916.166,
      "text": "How much more may it sell?"
    },
    "steps": [
      {
        "t": 916.166,
        "text": "5% × 15,000 = ₹750 cr",
        "tone": "teal"
      },
      {
        "t": 926.081,
        "text": "Only ₹520 cr cash sale counts",
        "tone": "teal"
      },
      {
        "t": 933.321,
        "text": "750 − 520 = ₹230 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 916.166,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 917.921,
          "k": "1"
        },
        {
          "t": 918.027,
          "k": "5"
        },
        {
          "t": 918.133,
          "k": "0"
        },
        {
          "t": 918.239,
          "k": "0"
        },
        {
          "t": 918.345,
          "k": "0"
        },
        {
          "t": 918.451,
          "k": "×"
        },
        {
          "t": 918.557,
          "k": "0"
        },
        {
          "t": 918.663,
          "k": "."
        },
        {
          "t": 918.769,
          "k": "0"
        },
        {
          "t": 918.875,
          "k": "5"
        },
        {
          "t": 918.981,
          "k": "="
        },
        {
          "t": 933.321,
          "k": "-"
        },
        {
          "t": 934.101,
          "k": "5"
        },
        {
          "t": 934.881,
          "k": "2"
        },
        {
          "t": 935.661,
          "k": "0"
        },
        {
          "t": 936.441,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 901.951,
      "end": 915.951,
      "dur": 14.0
    },
    "facts": [
      {
        "t": 893.961,
        "text": "Total book ₹50,000 cr"
      },
      {
        "t": 893.961,
        "text": "To RBI ₹450 · downgraded ₹300"
      },
      {
        "t": 893.961,
        "text": "For cash ₹520 · repo ₹400"
      }
    ]
  },
  {
    "t0": 937.441,
    "kind": "calcSum",
    "heading": "South Bank · Step 2: P&L Hit",
    "given": {
      "t": 937.441,
      "text": "Falls in the quarter, ₹ crore"
    },
    "prompt": {
      "t": 948.961,
      "until": 963.301,
      "text": "How much hits this quarter's profit?"
    },
    "steps": [
      {
        "t": 963.301,
        "text": "FVTPL + HFT = 7 + 12 = ₹19 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 963.301,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 968.821,
          "k": "7"
        },
        {
          "t": 969.166,
          "k": "+"
        },
        {
          "t": 969.511,
          "k": "1"
        },
        {
          "t": 969.856,
          "k": "2"
        },
        {
          "t": 970.201,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 951.001,
      "end": 963.001,
      "dur": 12.0
    },
    "facts": [
      {
        "t": 940.0,
        "text": "HTM 25 · AFS 18"
      },
      {
        "t": 944.1,
        "text": "Mutual funds in FVTPL 7 · HFT 12"
      }
    ]
  },
  {
    "t0": 971.201,
    "kind": "calcSum",
    "heading": "South Bank · Step 3: Forex Capital",
    "given": {
      "t": 971.201,
      "text": "Net long dollars"
    },
    "prompt": {
      "t": 982.601,
      "until": 993.381,
      "text": "Capital charge at 9%?"
    },
    "steps": [
      {
        "t": 993.381,
        "text": "200 × 9% = ₹18 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 993.381,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 997.701,
          "k": "2"
        },
        {
          "t": 997.904,
          "k": "0"
        },
        {
          "t": 998.106,
          "k": "0"
        },
        {
          "t": 998.309,
          "k": "×"
        },
        {
          "t": 998.511,
          "k": "0"
        },
        {
          "t": 998.714,
          "k": "."
        },
        {
          "t": 998.916,
          "k": "0"
        },
        {
          "t": 999.119,
          "k": "9"
        },
        {
          "t": 999.321,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 985.121,
      "end": 993.121,
      "dur": 8.0
    },
    "facts": [
      {
        "t": 978.1,
        "text": "Dealing room ₹120 cr · Branches ₹80 cr"
      }
    ]
  }
];
