window.D06B_CHAPTERS = window.D06B_CHAPTERS || {};
window.D06B_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "South Bank · Treasury Floor",
    "cards": [
      {
        "t": 0.5,
        "label": "ALCO Meeting",
        "body": "Printing last class's duration gap",
        "body2": "Tomorrow's ALCO agenda",
        "body2At": 8.28,
        "tone": "teal"
      },
      {
        "t": 15.38,
        "label": "Board Question",
        "body": "Reshape balance sheet or hedge?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 18.2,
    "kind": "calcSum",
    "heading": "Warm-Up · Duration Gap",
    "given": {
      "t": 27.28,
      "text": "RSA ₹5,000 cr (3y) · RSL ₹4,000 cr (1y)"
    },
    "prompt": {
      "t": 39.06,
      "until": 50.8,
      "text": "DG = MDA − (RSL / RSA) × MDL = ?"
    },
    "steps": [
      {
        "t": 50.8,
        "text": "Duration Gap = 2.2 years",
        "tone": "gold"
      },
      {
        "t": 52.54,
        "text": "4,000 / 5,000 × 1 = 0.8 → 3 − 0.8 = 2.2",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 42.48,
      "end": 50.48,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 59.5,
    "kind": "calcSum",
    "heading": "Warm-Up · Equity Change (+1%)",
    "given": {
      "t": 60.24,
      "text": "DG = 2.2 yrs · RSA = ₹5,000 cr · Δr = +1%"
    },
    "steps": [
      {
        "t": 65.72,
        "text": "2.2 × ₹5,000 cr × 1% = ₹110 cr",
        "tone": "teal"
      },
      {
        "t": 67.74,
        "text": "With minus sign → −₹110 cr fall",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 69.76,
    "kind": "cards",
    "heading": "South Bank · The 200 bps Shock",
    "cards": [
      {
        "t": 73.08,
        "label": "Duration Gap",
        "body": "1.85 years",
        "tone": "gold"
      },
      {
        "t": 77.44,
        "label": "+200 bps Shock",
        "body": "−37% off net worth",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 82.12,
      "text": "Board asks ALCO: reshape or hedge?",
      "tone": "teal"
    }
  },
  {
    "t0": 85.74,
    "kind": "question",
    "heading": "Sahana's Question",
    "question": "Why not set the gap to zero and stop worrying?",
    "questionAt": 90.7,
    "revealAt": 94.12,
    "answer": "No bank can remove both rate risks at once",
    "hold": {
      "start": 90.94,
      "end": 93.94,
      "dur": 3.0
    }
  },
  {
    "t0": 98.22,
    "kind": "cards",
    "heading": "The Rate-Risk Trade-Off",
    "cards": [
      {
        "t": 98.22,
        "label": "Long Fixed Bonds",
        "body": "Earnings steady · Value swings",
        "tone": "gold"
      },
      {
        "t": 103.98,
        "label": "All Overnight",
        "body": "Value steady · Earnings jump",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 109.44,
      "text": "Choose your risk inside Board limits",
      "tone": "gold"
    }
  }
];
