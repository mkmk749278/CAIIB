window.D06_CHAPTERS = window.D06_CHAPTERS || {};
window.D06_CHAPTERS[6] = [
  {
    "t0": 906.721,
    "kind": "cards",
    "heading": "Full Case · Coastal Bank",
    "cards": [
      {
        "t": 909.701,
        "label": "Balance Sheet",
        "body": "No middle figures given",
        "body2": "TA ₹2,500 cr · TL ₹2,250 cr",
        "body2At": 914.681,
        "tone": "teal"
      },
      {
        "t": 920.501,
        "label": "Durations & Shock",
        "body": "MDA 3.40y · MDL 1.60y · +150 bps",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 928.321,
    "kind": "calcSum",
    "heading": "Coastal Bank · Step 1 (Equity & Weight)",
    "given": {
      "t": 928.321,
      "text": "TA = ₹2,500 cr   ·   TL = ₹2,250 cr"
    },
    "prompt": {
      "t": 929.561,
      "until": 936.541,
      "text": "Equity & Weight (TL / TA) = ?"
    },
    "steps": [
      {
        "t": 940.021,
        "text": "Equity = 2,500 − 2,250 = ₹250 cr",
        "tone": "teal"
      },
      {
        "t": 946.617,
        "text": "Weight = 2,250 / 2,500 = 0.90",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 931.541,
      "end": 936.541,
      "dur": 5.0,
      "pauseSign": true
    }
  },
  {
    "t0": 946.961,
    "kind": "calcSum",
    "heading": "Coastal Bank · Step 2 (Duration Gap)",
    "given": {
      "t": 946.961,
      "text": "MDA 3.40y · MDL 1.60y · Weight 0.90"
    },
    "prompt": {
      "t": 950.261,
      "until": 958.741,
      "text": "DG = 3.40 − (0.90 × 1.60) = ?"
    },
    "steps": [
      {
        "t": 961.694,
        "text": "0.90 × 1.60 = 1.44",
        "tone": "teal"
      },
      {
        "t": 966.249,
        "text": "DG = 3.40 − 1.44 = 1.96 yrs",
        "tone": "gold"
      },
      {
        "t": 969.921,
        "text": "Trap: 1.80 means weight skipped",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 952.561,
      "end": 958.561,
      "dur": 6.0,
      "pauseSign": true
    }
  },
  {
    "t0": 971.041,
    "kind": "calcSum",
    "heading": "Coastal Bank · Step 3 (Leverage & MDE)",
    "given": {
      "t": 971.041,
      "text": "TA ₹2,500 cr · Equity ₹250 cr · DG 1.96y"
    },
    "prompt": {
      "t": 972.921,
      "until": 978.961,
      "text": "Leverage & MDE = ?"
    },
    "steps": [
      {
        "t": 982.241,
        "text": "Leverage = 2,500 / 250 = 10",
        "tone": "teal"
      },
      {
        "t": 985.801,
        "text": "MDE = 1.96 × 10 = 19.6",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 973.721,
      "end": 978.721,
      "dur": 5.0,
      "pauseSign": true
    }
  },
  {
    "t0": 987.741,
    "kind": "calcSum",
    "heading": "Coastal Bank · Step 4 (% Equity Change)",
    "given": {
      "t": 987.741,
      "text": "MDE = 19.6   ·   Shock = +150 bps (+1.5%)"
    },
    "prompt": {
      "t": 990.241,
      "until": 996.701,
      "text": "% ΔEquity = −MDE × Δr = ?"
    },
    "steps": [
      {
        "t": 998.654,
        "text": "19.6 × 1.5% = 29.4%",
        "tone": "teal"
      },
      {
        "t": 1003.381,
        "text": "+Gap & rise → −29.4% fall",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 991.391,
      "end": 996.391,
      "dur": 5.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1005.901,
    "kind": "calcSum",
    "heading": "Coastal Bank · Step 5 (₹ Fall & Check)",
    "given": {
      "t": 1005.901,
      "text": "Equity ₹250 cr · −29.4% (check via DG)"
    },
    "prompt": {
      "t": 1010.821,
      "until": 1019.761,
      "text": "ΔEquity (₹ cr) = ?"
    },
    "steps": [
      {
        "t": 1022.721,
        "text": "₹250 × 29.4% = −₹73.5 cr",
        "tone": "gold"
      },
      {
        "t": 1025.101,
        "text": "Check: 1.96 × 2,500 × 1.5% = ₹73.5 cr",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1013.571,
      "end": 1019.571,
      "dur": 6.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1032.721,
    "kind": "cards",
    "heading": "Coastal Bank · At +200 bps",
    "cards": [
      {
        "t": 1039.301,
        "label": "Outlier Test",
        "body": "19.6 × 2% = 39.2% (> 20% line)",
        "tone": "coral"
      },
      {
        "t": 1046.041,
        "label": "Accounting",
        "body": "Fall in value — not booked loss",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 1046.661,
      "text": "Next: 7 exam questions (sums & statements)",
      "tone": "gold"
    },
    "hold": {
      "start": 1050.341,
      "end": 1053.341,
      "dur": 3.0
    }
  }
];
