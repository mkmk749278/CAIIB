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
        "big": "(F\u2212S)/S",
        "sub": "\u00d7 (365 / days) \u00d7 100",
        "sub2": "+ Foreign rate \u2212 Domestic rate",
        "sub2At": 865.1,
        "tone": "teal"
      },
      {
        "t": 878.3,
        "label": "2 Exam Traps",
        "big": "365 Days",
        "sub": "Never 360 \u00b7 Round 2 decimals",
        "sub2": "360 days shifts by bps",
        "sub2At": 880.1,
        "sub3": "Typed numericals (Jun 2023+)",
        "sub3At": 886.0,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 895.19,
    "kind": "question",
    "heading": "July 2024 Case \u00b7 Step 1 (Bid / Offer)",
    "question": "July 2024 Past-Exam Case Study:",
    "questionAt": 895.5,
    "question2": "Kaveri Bank Mumbai: \u20b910cr spare for 14 days",
    "question2At": 900.9,
    "question3": "Lend INR @ 6.00% or place USD @ 4.20%?",
    "question3At": 906.0,
    "subPrompt": {
      "t": 917.5,
      "text": "Spot 83.48/83.50 \u00b7 14d Fwd 83.62/83.65"
    },
    "question4": "Buy USD spot, sell fwd: rates & rupee premium?",
    "question4At": 931.9,
    "options": [],
    "hold": {
      "start": 942.874,
      "end": 948.87,
      "dur": 6.0
    },
    "revealAt": 949.17,
    "answer": "Pay offer 83.50 \u00b7 Get bid 83.62 -> +\u20b90.12",
    "answer2": "Quoting bank buys low, sells high",
    "answer2At": 952.0,
    "answer3": "Spot 83.50 \u00b7 Fwd 83.62 -> Premium = \u20b90.12",
    "answer3At": 959.7,
    "answerTone": "gold"
  },
  {
    "t0": 970.85,
    "kind": "calcSum",
    "heading": "July 2024 Case \u00b7 Steps 2 & 3 (365-Day Gain)",
    "given": {
      "t": 971.1,
      "text": "Prem \u20b90.12 \u00b7 Spot 83.50 \u00b7 14d \u00b7 Fgn 4.20% \u00b7 Dom 6.00%"
    },
    "prompt": {
      "t": 974.0,
      "text": "Step 2: Annualised premium % (365-day, 2 dec)",
      "until": 992.25
    },
    "hold": {
      "start": 980.134,
      "end": 992.13,
      "dur": 12.0
    },
    "steps": [
      {
        "t": 992.5,
        "text": "Step 2: (0.12/83.50) \u00d7 (365/14) \u00d7 100 = 3.7468%",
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
    "t0": 1019.0,
    "kind": "calcSum",
    "heading": "July 2024 Case \u00b7 Step 3 Answer",
    "given": {
      "t": 1019.0,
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
      "dur": 8.0
    },
    "steps": [
      {
        "t": 1027.5,
        "text": "3.7468% + 4.20% = 7.9468% (7.95%)",
        "tone": "teal"
      },
      {
        "t": 1037.5,
        "text": "7.9468% \u2212 6.00% = +1.95% p.a. \u2713",
        "tone": "gold"
      },
      {
        "t": 1044.0,
        "text": "Trap: 360-day year gives 1.90% (wrong!)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1050.79,
    "kind": "question",
    "heading": "July 2024 Case \u00b7 Step 4 (Book & Type)",
    "question": "Which book holds this 14-day deal? Arbitrage or speculation?",
    "questionAt": 1051.0,
    "options": [],
    "hold": {
      "start": 1057.014,
      "end": 1062.01,
      "dur": 5.0
    },
    "revealAt": 1062.35,
    "answer": "Trading Book \u00b7 Arbitrage",
    "answer2": "Arbitrage: both legs locked on day 1",
    "answer2At": 1069.0,
    "answer3": "Speculation = unhedged open position",
    "answer3At": 1075.1,
    "answer4": "What got those sums right?",
    "answer4At": 1085.5,
    "answer5": "Match tenor \u00b7 365 days \u00b7 lock legs",
    "answer5At": 1087.8,
    "answer6": "RBI NOOPL cap = 25% of total capital",
    "answer6At": 1096.5,
    "answerTone": "teal"
  },
  {
    "t0": 1108.43,
    "kind": "question",
    "heading": "Motive Check 1 \u00b7 Overnight Dollar Bet",
    "question": "Dealer buys USD overnight hoping rupee weakens tomorrow.",
    "questionAt": 1108.6,
    "options": [
      {
        "t": 1113.0,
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
      "dur": 4.0
    },
    "revealAt": 1120.63,
    "answer": "Speculation (unhedged directional bet)",
    "answerTone": "coral"
  },
  {
    "t0": 1126.19,
    "kind": "question",
    "heading": "Motive Check 2 \u00b7 Short-Selling Rule",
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
        "t": 1130.0,
        "text": "Both",
        "correct": false
      }
    ],
    "hold": {
      "start": 1132.064,
      "end": 1136.06,
      "dur": 4.0
    },
    "revealAt": 1136.29,
    "answer": "Central G-Sec only (no equity)",
    "answer2": "Earn via volume & arbitrage",
    "answer2At": 1143.7,
    "answer3": "No equity shorts or sub trading",
    "answer3At": 1148.1,
    "answerTone": "teal"
  }
];
