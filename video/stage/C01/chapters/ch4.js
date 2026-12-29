window.C01_CHAPTERS = window.C01_CHAPTERS || {};
window.C01_CHAPTERS[4] = [
  {
    "t0": 851.21,
    "kind": "cards",
    "heading": "Short-Tenor Formula (365-Day Basis)",
    "cards": [
      {
        "t": 851.5,
        "label": "Annualised Prem",
        "big": "(F−S)/S",
        "sub": "× (365 / days) × 100",
        "sub2": "+ Foreign rate − Domestic rate",
        "sub2At": 865.1,
        "tone": "teal"
      },
      {
        "t": 878.3,
        "label": "2 Exam Traps",
        "big": "365 Days",
        "sub": "Never 360 · Round 2 decimals",
        "sub2": "360 days shifts by bps",
        "sub2At": 880.1,
        "sub3": "Typed numericals (Jun 2023+)",
        "sub3At": 886,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 895.19,
    "kind": "cards",
    "heading": "July 2024 Case · Kaveri Bank Setup",
    "cards": [
      {
        "t": 895.5,
        "label": "July 2024",
        "big": "Case Study",
        "sub": "Past-exam setup",
        "tone": "teal"
      },
      {
        "t": 900.7,
        "label": "Mumbai Desk",
        "big": "₹10 crore",
        "sub": "Spare for 14 days",
        "tone": "gold"
      },
      {
        "t": 905.8,
        "label": "2 Choices",
        "big": "6.00% vs 4.20%",
        "sub": "INR vs USD + fwd",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 917.31,
    "kind": "cards",
    "heading": "July 2024 Case · Interbank Quotes",
    "cards": [
      {
        "t": 917.6,
        "label": "Spot Quote",
        "big": "83.48 / 83.50",
        "sub": "Bid / Offer",
        "tone": "teal"
      },
      {
        "t": 925.5,
        "label": "14d Forward",
        "big": "83.62 / 83.65",
        "sub": "Bid / Offer",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 931.67,
    "kind": "question",
    "heading": "July 2024 Case · Step 1 (Bid / Offer)",
    "question": "Buy USD spot, sell fwd: rates & rupee premium?",
    "questionAt": 931.9,
    "options": [],
    "hold": {
      "start": 942.874,
      "end": 948.87,
      "dur": 6
    },
    "revealAt": 949.17,
    "answer": "Pay higher offer · Receive lower bid",
    "answerTone": "gold"
  },
  {
    "t0": 959.37,
    "kind": "cards",
    "heading": "Step 1 Result · Forward Premium",
    "cards": [
      {
        "t": 959.5,
        "label": "Spot -> Fwd",
        "big": "83.50 -> 83.62",
        "sub": "Pay offer · Get bid",
        "tone": "teal"
      },
      {
        "t": 965.5,
        "label": "Forward Premium",
        "big": "+₹0.12",
        "sub": "83.62 − 83.50",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 970.85,
    "kind": "calcSum",
    "heading": "July 2024 Case · Steps 2 & 3 (365-Day Gain)",
    "given": {
      "t": 971.1,
      "text": "Prem ₹0.12 · Spot 83.50 · 14d · Fgn 4.20% · Dom 6.00%"
    },
    "prompt": {
      "t": 974,
      "text": "Step 2: Annualised premium % (365-day, 2 dec)",
      "until": 992.25
    },
    "hold": {
      "start": 980.134,
      "end": 992.13,
      "dur": 12
    },
    "steps": [
      {
        "t": 992.5,
        "text": "Step 2: (0.12/83.50) × (365/14) × 100 = 3.7468%",
        "text2": "Step 2: Rounds to 3.75% p.a.",
        "text2At": 1004.8,
        "tone": "teal"
      },
      {
        "t": 1008.3,
        "text": "Step 3: Add 4.20% foreign, compare vs 6.00% INR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1019,
    "kind": "calcSum",
    "heading": "July 2024 Case · Step 3 Answer",
    "given": {
      "t": 1019,
      "text": "3.7468% + 4.20% vs 6.00% domestic"
    },
    "prompt": {
      "t": 1019.2,
      "text": "Find net annualised gain %",
      "until": 1027.35
    },
    "hold": {
      "start": 1019.154,
      "end": 1027.15,
      "dur": 8
    },
    "steps": [
      {
        "t": 1027.5,
        "text": "3.7468% + 4.20% = 7.9468% (7.95%)",
        "tone": "teal"
      },
      {
        "t": 1037.5,
        "text": "7.9468% − 6.00% = +1.95% p.a. ✓",
        "tone": "gold"
      },
      {
        "t": 1044,
        "text": "Trap: 360-day year gives 1.90% (wrong!)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1050.79,
    "kind": "question",
    "heading": "July 2024 Case · Step 4 (Book & Type)",
    "question": "Which book holds this 14-day deal? Arbitrage or speculation?",
    "questionAt": 1051,
    "options": [],
    "hold": {
      "start": 1057.014,
      "end": 1062.01,
      "dur": 5
    },
    "revealAt": 1062.35,
    "answer": "Trading Book · Arbitrage",
    "answer2": "Arbitrage: both legs locked on day 1",
    "answer2At": 1069,
    "answer3": "Speculation = unhedged open position",
    "answer3At": 1075.1,
    "answer4": "What got those sums right?",
    "answer4At": 1085.5,
    "answer5": "Match tenor · 365 days · lock legs",
    "answer5At": 1087.8,
    "answer6": "RBI NOOPL cap = 25% of total capital",
    "answer6At": 1096.5,
    "answerTone": "teal"
  },
  {
    "t0": 1108.43,
    "kind": "question",
    "heading": "Motive Check 1 · Overnight Dollar Bet",
    "question": "Dealer buys USD overnight hoping rupee weakens tomorrow.",
    "questionAt": 1108.6,
    "options": [
      {
        "t": 1113,
        "text": "Arbitrage",
        "correct": false
      },
      {
        "t": 1114.2,
        "text": "Speculation",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "hold": {
      "start": 1116.224,
      "end": 1120.22,
      "dur": 4
    },
    "revealAt": 1120.63,
    "answer": "Speculation (unhedged directional bet)",
    "answerTone": "coral"
  },
  {
    "t0": 1126.19,
    "kind": "question",
    "heading": "Motive Check 2 · Short-Selling Rule",
    "question": "Can a bank short-sell G-Sec or equity?",
    "questionAt": 1126.4,
    "options": [
      {
        "t": 1128.5,
        "text": "Central G-Sec only",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1130,
        "text": "Both",
        "correct": false
      }
    ],
    "hold": {
      "start": 1132.064,
      "end": 1136.06,
      "dur": 4
    },
    "revealAt": 1136.29,
    "answer": "Central G-Sec only (no equity)",
    "answerTone": "teal"
  },
  {
    "t0": 1143.53,
    "kind": "cards",
    "heading": "Where Treasury Earns",
    "cards": [
      {
        "t": 1143.7,
        "label": "Allowed",
        "big": "Volume · Arb",
        "sub": "Spreads & matched arb",
        "tone": "teal"
      },
      {
        "t": 1147.9,
        "label": "Prohibited",
        "big": "No Eq Shorts",
        "sub": "No subsidiary trading",
        "tone": "coral"
      }
    ]
  }
];
