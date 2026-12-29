window.C07b_CHAPTERS = window.C07b_CHAPTERS || {};
window.C07b_CHAPTERS[5] = [
  {
    "t0": 864.261,
    "kind": "calcSum",
    "heading": "South Bank · Step 1: HTM Limit",
    "given": {
      "t": 864.261,
      "text": "South Bank · 3-Step Case",
      "text2": "Opening HTM ₹15,000 cr (Total ₹50k bait)",
      "text2At": 869.741,
      "text3": "Sold: ₹450 RBI · ₹300 cut · ₹520 cash · ₹400 repo",
      "text3At": 878.201
    },
    "steps": [
      {
        "t": 893.961,
        "text": "Remaining HTM sale without RBI?",
        "tone": "teal"
      },
      {
        "t": 916.166,
        "text": "5% × 15,000 = ₹750 cr (₹520 counts)",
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
          "t": 934.181,
          "k": "5"
        },
        {
          "t": 935.041,
          "k": "2"
        },
        {
          "t": 935.901,
          "k": "0"
        },
        {
          "t": 936.761,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 901.951,
      "end": 915.951,
      "dur": 14.0
    }
  },
  {
    "t0": 937.441,
    "kind": "calcSum",
    "heading": "South Bank · Step 2: P&L Hit",
    "given": {
      "t": 937.441,
      "text": "Falls: HTM ₹25 · AFS ₹18 · FVTPL ₹7 · HFT ₹12 cr"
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
          "t": 969.266,
          "k": "+"
        },
        {
          "t": 969.711,
          "k": "1"
        },
        {
          "t": 970.156,
          "k": "2"
        },
        {
          "t": 970.601,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 951.001,
      "end": 963.001,
      "dur": 12.0
    }
  },
  {
    "t0": 971.201,
    "kind": "calcSum",
    "heading": "South Bank · Step 3: Forex Capital",
    "given": {
      "t": 971.201,
      "text": "Long USD: ₹120 cr Dealing + ₹80 cr Branches"
    },
    "prompt": {
      "t": 982.601,
      "until": 993.381,
      "text": "Capital charge at 9% (whole bank)?"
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
          "t": 997.781,
          "k": "2"
        },
        {
          "t": 998.086,
          "k": "0"
        },
        {
          "t": 998.391,
          "k": "0"
        },
        {
          "t": 998.696,
          "k": "×"
        },
        {
          "t": 999.001,
          "k": "0"
        },
        {
          "t": 999.306,
          "k": "."
        },
        {
          "t": 999.611,
          "k": "0"
        },
        {
          "t": 999.916,
          "k": "9"
        },
        {
          "t": 1000.221,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 985.121,
      "end": 993.121,
      "dur": 8.0
    }
  }
];
