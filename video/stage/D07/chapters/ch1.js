window.D07_CHAPTERS = window.D07_CHAPTERS || {};
window.D07_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Profit Planning \u00b7 Opening Case",
    "cards": [
      {
        "t": 0.2,
        "label": "Region 1",
        "big": "\u20b940 cr",
        "sub": "Planning room",
        "sub2": "Year-end results",
        "sub2At": 1.2,
        "sub3": "Exact same profit",
        "sub3At": 7.5,
        "tone": "teal"
      },
      {
        "t": 4.2,
        "label": "Region 2",
        "big": "\u20b940 cr",
        "sub": "Year-end profit",
        "sub2": "Same bottom line",
        "sub2At": 10.2,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 12.9,
    "kind": "calcSum",
    "heading": "Warm-up \u00b7 Duration Gap Shock",
    "given": {
      "t": 13.1,
      "text": "DGAP 1.5 \u00b7 RSA \u20b96,000 cr",
      "text2": "Eq \u20b9600 cr \u00b7 200 bps shock",
      "text2At": 21.0
    },
    "prompt": {
      "t": 28.8,
      "text": "What is the % fall in equity?",
      "until": 39.2
    },
    "hold": {
      "start": 31.11,
      "end": 39.11,
      "dur": 8.0
    },
    "calc": {
      "t": 39.4,
      "presses": [
        {
          "t": 39.6,
          "k": "1"
        },
        {
          "t": 39.9,
          "k": "."
        },
        {
          "t": 40.2,
          "k": "5"
        },
        {
          "t": 40.6,
          "k": "\u00d7"
        },
        {
          "t": 41.0,
          "k": "6"
        },
        {
          "t": 41.3,
          "k": "0"
        },
        {
          "t": 41.6,
          "k": "0"
        },
        {
          "t": 41.9,
          "k": "0"
        },
        {
          "t": 42.3,
          "k": "\u00d7"
        },
        {
          "t": 42.7,
          "k": "0"
        },
        {
          "t": 43.0,
          "k": "."
        },
        {
          "t": 43.3,
          "k": "0"
        },
        {
          "t": 43.6,
          "k": "2"
        },
        {
          "t": 44.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 39.5,
        "text": "1.5 \u00d7 6,000 \u00d7 0.02 = \u20b9180 cr",
        "tone": "gold"
      },
      {
        "t": 44.8,
        "text": "180 \u00f7 600 = 30% fall",
        "tone": "coral"
      },
      {
        "t": 48.0,
        "text": "> 20% limit \u2192 Outlier",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 50.4,
    "kind": "question",
    "heading": "Two Regions \u00b7 Same \u20b940 cr",
    "question": "Two regions, same \u20b940 cr",
    "questionAt": 50.6,
    "question2": "Which \u20b940 cr for next year?",
    "question2At": 61.8,
    "options": [
      {
        "t": 53.5,
        "text": "Guntur: interest & fees",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 57.5,
        "text": "Vizag: bond gains",
        "correct": false
      }
    ],
    "hold": {
      "start": 64.46,
      "end": 68.46,
      "dur": 4.0
    },
    "revealAt": 68.7,
    "answer": "Keep that thought",
    "answer2": "P&L shows the real plan",
    "answer2At": 70.0,
    "answerTone": "gold"
  },
  {
    "t0": 73.4,
    "kind": "cards",
    "heading": "Form B P&L (Sec 29) \u00b7 3 Income Levers",
    "cards": [
      {
        "t": 73.6,
        "label": "Schedule 13",
        "big": "Interest",
        "sub": "Interest earned",
        "sub2": "Core loan yield",
        "sub2At": 86.0,
        "tone": "teal"
      },
      {
        "t": 83.2,
        "label": "Schedule 14",
        "big": "Fees",
        "sub": "Commission",
        "sub2": "Other income",
        "sub2At": 90.5,
        "tone": "gold"
      },
      {
        "t": 88.8,
        "label": "Schedule 14",
        "big": "Treasury",
        "sub": "Bond gains",
        "sub2": "Other income",
        "sub2At": 92.2,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 94.5,
    "kind": "question",
    "heading": "3 Cost Levers \u00b7 Sch 15 & Sch 16",
    "question": "Max income & cut all cost?",
    "questionAt": 94.7,
    "options": [
      {
        "t": 95.8,
        "text": "Sch 15: Interest paid",
        "correct": false
      },
      {
        "t": 98.5,
        "text": "Sch 16: Staff & opex",
        "correct": false
      },
      {
        "t": 103.2,
        "text": "Cut every cost?",
        "correct": false
      }
    ],
    "hold": {
      "start": 107.09,
      "end": 110.09,
      "dur": 3.0
    },
    "revealAt": 110.3,
    "answer": "No \u2014 levers pull opposite",
    "answer2": "Chasing yield adds risk",
    "answer2At": 111.5,
    "answer3": "Lasting profit within risk",
    "answer3At": 116.5,
    "answerTone": "teal"
  },
  {
    "t0": 121.2,
    "kind": "cards",
    "heading": "Why Guntur Beats Vizag",
    "cards": [
      {
        "t": 121.4,
        "label": "Vizag \u00b7 Bond Gain",
        "big": "Rate-Linked",
        "sub": "Moves with rates",
        "sub2": "Yields rise \u2192 loss",
        "sub2At": 123.3,
        "sub3": "Deduction in Sch 14",
        "sub3At": 127.0,
        "tone": "coral"
      },
      {
        "t": 132.0,
        "label": "Guntur \u00b7 Core Plan",
        "big": "Repeatable",
        "sub": "Interest & fees",
        "sub2": "Stays in next plan",
        "sub2At": 134.8,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 138.2,
    "kind": "question",
    "heading": "Playing Safe \u00b7 Extra G-Secs Beyond SLR",
    "question": "Extra G-Secs beyond SLR?",
    "questionAt": 138.4,
    "options": [
      {
        "t": 141.0,
        "text": "0% risk weight",
        "correct": false
      },
      {
        "t": 144.8,
        "text": "Thin profit",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "hold": {
      "start": 147.39,
      "end": 150.39,
      "dur": 3.0
    },
    "revealAt": 150.6,
    "answer": "0% RW \u00b7 Safe & liquid",
    "answer2": "Lower yield \u2192 thin profit",
    "answer2At": 155.6,
    "answerTone": "gold"
  },
  {
    "t0": 159.4,
    "kind": "cards",
    "heading": "Reckless Lending \u00b7 NPA Hits Twice",
    "cards": [
      {
        "t": 159.6,
        "label": "Hit 1 \u00b7 Income",
        "big": "Stops",
        "sub": "No NPA interest",
        "sub2": "Stops booking",
        "sub2At": 164.0,
        "tone": "coral"
      },
      {
        "t": 168.0,
        "label": "Hit 2 \u00b7 Profit",
        "big": "Provisions",
        "sub": "Before net profit",
        "sub2": "Cuts Tier 1 cap",
        "sub2At": 171.2,
        "tone": "coral"
      },
      {
        "t": 174.0,
        "label": "Unsecured NPA",
        "big": "150% RW",
        "sub": "After provisions",
        "sub2": "Heavy capital",
        "sub2At": 178.0,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 181.3,
    "kind": "trap",
    "heading": "Exam Trap \u00b7 Statutory Reserve Transfer",
    "myth": {
      "t": 181.5,
      "label": "BR Act Floor",
      "body": "20% of net profit",
      "body2": "20% = Act minimum",
      "body2At": 184.8,
      "strikeAt": 199.0
    },
    "truth": {
      "t": 189.2,
      "label": "RBI Rule",
      "body": "\u2265 25% Statutory Reserve",
      "body2": "25% = RBI rule",
      "body2At": 199.4
    },
    "foot": {
      "t": 196.0,
      "text": "Don't swap 20% & 25%",
      "tone": "gold"
    }
  },
  {
    "t0": 204.6,
    "kind": "question",
    "heading": "Quick Check \u00b7 Form B Placement",
    "question": "Net loss on selling investments?",
    "questionAt": 204.8,
    "options": [
      {
        "t": 206.8,
        "text": "Deduction in Sch 14",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 208.2,
        "text": "Expense in Sch 16",
        "correct": false
      }
    ],
    "hold": {
      "start": 209.75,
      "end": 212.75,
      "dur": 3.0
    },
    "revealAt": 213.0,
    "answer": "Deduction in Sch 14",
    "answer2": "Provisions sit before net profit",
    "answer2At": 216.8,
    "answerTone": "teal"
  }
];
