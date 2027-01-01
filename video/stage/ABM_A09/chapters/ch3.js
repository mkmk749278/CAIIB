window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[3] = [
  {
    "t0": 759.89,
    "kind": "calcSum",
    "heading": "Complement Rule: 'At Least One'",
    "given": {
      "t": 759.89,
      "text": "3 Independent Server Alerts · Each has 20% (0.20) fire chance"
    },
    "steps": [
      {
        "t": 788.89,
        "text": "P(At least one) = 1 − P(None fire)",
        "tone": "teal"
      },
      {
        "t": 812.43,
        "text": "P(All 3 silent) = 0.80 × 0.80 × 0.80 = 0.512",
        "tone": "neutral"
      },
      {
        "t": 827.03,
        "text": "1 − 0.512 = 0.488 (48.8% at least one)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 827.03,
      "presses": [
        {
          "t": 827.81,
          "k": "1"
        },
        {
          "t": 828.36,
          "k": "-"
        },
        {
          "t": 828.91,
          "k": "0"
        },
        {
          "t": 829.46,
          "k": "."
        },
        {
          "t": 830.01,
          "k": "5"
        },
        {
          "t": 830.56,
          "k": "1"
        },
        {
          "t": 831.11,
          "k": "2"
        },
        {
          "t": 831.66,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 768.4,
        "text": "Find the chance that at least one alert fires",
        "tone": "gold"
      },
      {
        "t": 775.67,
        "text": "Direct sum takes 7 separate cases — too slow",
        "tone": "coral"
      },
      {
        "t": 798.29,
        "text": "An event and its complement always sum to 1",
        "tone": "teal"
      },
      {
        "t": 805.61,
        "text": "Each alert has 0.20 fire, 0.80 silent chance",
        "tone": "gold"
      },
      {
        "t": 819.53,
        "text": "0.80 × 0.80 × 0.80 = 0.512 all silent",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 841.15,
    "kind": "question",
    "heading": "Your Turn: Complement Rule",
    "question": "2 independent gateways each have 10% chance of going offline. P(at least one offline)?",
    "hold": {
      "start": 854.08,
      "end": 864.08
    },
    "revealAt": 864.45,
    "answer": "1 − (0.90 × 0.90) = 1 − 0.81 = 0.19 (19%)",
    "answer2": "10% failure on two systems nearly doubles to 19%",
    "answer2At": 883.83,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 874.99,
        "text": "Both stay online: 0.90 × 0.90 = 0.81",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 897.79,
    "kind": "calcSum",
    "heading": "Conditional Probability: 'Given' Shrinks the Room",
    "given": {
      "t": 911.75,
      "text": "200 Loans: Salaried 120 (108 On-Time, 12 Overdue) · Self-Emp 80 (62 On-Time, 18 Overdue)"
    },
    "steps": [
      {
        "t": 930.57,
        "text": "Find P(Overdue | Self-Employed)",
        "tone": "teal"
      },
      {
        "t": 955.33,
        "text": "Universe shrinks from 200 to 80 Self-Employed",
        "tone": "neutral"
      },
      {
        "t": 967.21,
        "text": "18 ÷ 80 = 0.225 (22.5% vs 15% branch avg)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 967.21,
      "presses": [
        {
          "t": 967.27,
          "k": "1"
        },
        {
          "t": 967.82,
          "k": "8"
        },
        {
          "t": 968.37,
          "k": "/"
        },
        {
          "t": 968.92,
          "k": "8"
        },
        {
          "t": 969.47,
          "k": "0"
        },
        {
          "t": 970.02,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 922.1,
        "text": "30 of 200 loans are overdue (15% overall)",
        "tone": "gold"
      },
      {
        "t": 939.21,
        "text": "P(B | A) keeps only rows matching the condition",
        "tone": "teal"
      },
      {
        "t": 948.21,
        "text": "Throw away every row outside the given group",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 978.35,
    "kind": "calcSum",
    "heading": "Conditional Formula & Dependent Multiplication",
    "given": {
      "t": 978.35,
      "text": "P(B | A) = P(A and B) ÷ P(A)"
    },
    "steps": [
      {
        "t": 984.01,
        "text": "(18/200) ÷ (80/200) = 18 ÷ 80 = 0.225",
        "tone": "teal"
      },
      {
        "t": 998.17,
        "text": "Dependent AND: P(A and B) = P(A) × P(B | A)",
        "tone": "gold"
      },
      {
        "t": 1010.06,
        "text": "0.40 × 0.225 = 0.09 (= 18/200)",
        "tone": "teal"
      }
    ],
    "subBeats": [
      {
        "t": 992.42,
        "text": "Both denominators of 200 cancel out cleanly",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1021.87,
    "kind": "question",
    "heading": "Your Turn: Do Not Flip the Given",
    "question": "30 overdue loans: 12 Salaried, 18 Self-Employed. Given Overdue, P(Salaried)?",
    "subPrompt": {
      "t": 1031.31,
      "text": "Shrink the room to the 30 overdue loans"
    },
    "hold": {
      "start": 1040.3,
      "end": 1050.3
    },
    "revealAt": 1050.57,
    "answer": "12 ÷ 30 = 0.40 (40% — universe is 30 overdue)",
    "answer2": "P(Overdue | Salaried) = 12/120 = 10% ≠ 40%",
    "answer2At": 1066.53,
    "answer3": "Self-employed overdue rate is over double salaried",
    "answer3At": 1088.41,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1059.35,
        "text": "Divide 12 salaried overdue by 30 total overdue",
        "tone": "teal"
      },
      {
        "t": 1076.08,
        "text": "12/120 = 10% vs 12/30 = 40% — huge gap",
        "tone": "gold"
      },
      {
        "t": 1084.97,
        "text": "Flipping the given changes the denominator",
        "tone": "coral"
      }
    ]
  }
];
