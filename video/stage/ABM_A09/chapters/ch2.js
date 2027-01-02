window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[2] = [
  {
    "t0": 306.8,
    "kind": "calcSum",
    "heading": "Addition Rule: Mutually Exclusive (OR)",
    "given": {
      "t": 306.8,
      "text": "20 Apps: 8 Sal · 5 Self-Emp · 7 Pens"
    },
    "steps": [
      {
        "t": 329.42,
        "text": "No overlap → OR adds",
        "tone": "teal"
      },
      {
        "t": 340.14,
        "text": "(8 + 5) ÷ 20 = 13 ÷ 20 = 0.65 (65%)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 340.14,
      "presses": [
        {
          "t": 340.28,
          "k": "8"
        },
        {
          "t": 340.83,
          "k": "+"
        },
        {
          "t": 341.38,
          "k": "5"
        },
        {
          "t": 341.93,
          "k": "="
        },
        {
          "t": 342.48,
          "k": "/"
        },
        {
          "t": 343.03,
          "k": "2"
        },
        {
          "t": 343.58,
          "k": "0"
        },
        {
          "t": 344.13,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 315,
        "text": "No borrower sits in two buckets at once",
        "tone": "teal"
      },
      {
        "t": 321.54,
        "text": "Find P(Salaried or Self-Employed)",
        "tone": "gold"
      }
    ],
    "beats": [
      318.63,
      331.73,
      346.66
    ]
  },
  {
    "t0": 352,
    "kind": "trap",
    "heading": "General Addition Rule: Subtract Overlap",
    "myth": {
      "t": 363.5,
      "label": "Common Mistake",
      "body": "Counts 10 overlapping files twice",
      "strikeAt": 375.5,
      "body2": "10 files counted in both 30 and 20",
      "body2At": 378.5
    },
    "truth": {
      "t": 387.5,
      "label": "General Addition Rule",
      "body": "Subtract the overlap once"
    },
    "beats": [
      356.59,
      361.82,
      363.5,
      370.01,
      375.69,
      378.5,
      383.77,
      387.5,
      391.09
    ],
    "foot": {
      "t": 356.4,
      "text": "100 files: 30 KYC · 20 Proof · 10 Both",
      "tone": "teal"
    }
  },
  {
    "t0": 400,
    "kind": "calcSum",
    "heading": "General Addition · Solve",
    "given": {
      "t": 400,
      "text": "100 Files: 30 KYC · 20 Proof · 10 Both"
    },
    "steps": [
      {
        "t": 400.96,
        "text": "Subtract 10-file overlap once",
        "tone": "teal"
      },
      {
        "t": 409.46,
        "text": "30 + 20 − 10 = 40 defective files",
        "tone": "teal"
      },
      {
        "t": 412.5,
        "text": "40 ÷ 100 = 0.40 (40%, not 50%)",
        "tone": "gold"
      }
    ],
    "subBeats": [
      {
        "t": 406,
        "text": "Subtract overlap once",
        "tone": "gold"
      },
      {
        "t": 419.15,
        "text": "40% defect rate, not 50%",
        "tone": "teal"
      }
    ],
    "beats": [
      400.96,
      409.46,
      412.45
    ]
  },
  {
    "t0": 426.16,
    "kind": "question",
    "heading": "Your Turn: General Addition Rule",
    "question": "50 loans: 20 late GST, 15 high card, 5 both. P(≥1 flag)?",
    "subPrompt": {
      "t": 435.64,
      "text": "Add both, minus 5, ÷ 50"
    },
    "hold": {
      "start": 443.68,
      "end": 453.68
    },
    "revealAt": 453.96,
    "answer": "20 + 15 − 5 = 30 → 0.60 (60%)",
    "answer2": "Subtract overlap to avoid double-counting",
    "answer2At": 472.48,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 464.28,
        "text": "Forgetting −5 gives 0.70",
        "tone": "coral"
      }
    ],
    "beats": [
      439.05,
      458.73
    ]
  },
  {
    "t0": 480.32,
    "kind": "calcSum",
    "heading": "Multiplication Rule: Independent Events (AND)",
    "given": {
      "t": 480.32,
      "text": "PAN = 90% (0.90) · Bureau = 80% (0.80)"
    },
    "steps": [
      {
        "t": 505.86,
        "text": "OR adds · AND multiplies",
        "tone": "teal"
      },
      {
        "t": 521.16,
        "text": "0.90 × 0.80 = 0.72 (72%)",
        "tone": "gold"
      },
      {
        "t": 533.12,
        "text": "Two dice, both 3: 1/6 × 1/6 = 1/36",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 521.16,
      "presses": [
        {
          "t": 523.7,
          "k": "0"
        },
        {
          "t": 524.2,
          "k": "."
        },
        {
          "t": 524.7,
          "k": "9"
        },
        {
          "t": 525.2,
          "k": "0"
        },
        {
          "t": 525.7,
          "k": "*"
        },
        {
          "t": 526.2,
          "k": "0"
        },
        {
          "t": 526.7,
          "k": "."
        },
        {
          "t": 527.2,
          "k": "8"
        },
        {
          "t": 527.7,
          "k": "0"
        },
        {
          "t": 528.2,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 489.88,
        "text": "Two separate digital checks",
        "tone": "teal"
      },
      {
        "t": 498.1,
        "text": "Servers do not affect each other",
        "tone": "gold"
      },
      {
        "t": 514.5,
        "text": "P(A and B) = P(A) × P(B)",
        "tone": "teal"
      },
      {
        "t": 541.41,
        "text": "First die ignores second die",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 548.98,
    "kind": "calcSum",
    "heading": "Without Replacement: Dependent Draws",
    "given": {
      "t": 548.98,
      "text": "10 Bulbs (4 Working, 6 Defective) · Pick 3 without replacement"
    },
    "steps": [
      {
        "t": 570.2,
        "text": "1st working: 4/10 · 2nd: 3/9 · 3rd: 2/8",
        "tone": "teal"
      },
      {
        "t": 607.82,
        "text": "Top: 4 × 3 × 2 = 24 · Bottom: 10 × 9 × 8 = 720",
        "tone": "neutral"
      },
      {
        "t": 611.34,
        "text": "24 ÷ 720 = 0.0333 = 1/30",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 629.96,
      "text": "No replacement shrinks the pot on every pull",
      "tone": "teal"
    },
    "subBeats": [
      {
        "t": 559.31,
        "text": "Pick 3 bulbs without putting any bulb back",
        "tone": "coral"
      },
      {
        "t": 577.38,
        "text": "After 1st pick: 9 bulbs left, 3 working",
        "tone": "gold"
      },
      {
        "t": 589.52,
        "text": "After 2nd pick: 8 bulbs left, 2 working",
        "tone": "teal"
      },
      {
        "t": 597.72,
        "text": "Each pick changes the pool — dependent draws",
        "tone": "coral"
      },
      {
        "t": 624.24,
        "text": "24 ÷ 720 = 0.0333 (exact fraction 1/30)",
        "tone": "gold"
      }
    ],
    "beats": [
      560.61,
      566.49,
      572.11,
      586.21,
      594.19,
      603.35,
      614.41
    ]
  },
  {
    "t0": 635.66,
    "kind": "question",
    "heading": "Your Turn: Without Replacement (52 Cards)",
    "question": "2 cards drawn without replacement from 52 cards (4 aces). P(both are aces)?",
    "subPrompt": {
      "t": 643.59,
      "text": "Shrink the deck and aces after the first draw"
    },
    "hold": {
      "start": 650.57,
      "end": 665.57
    },
    "revealAt": 665.57,
    "answer": "4/52 × 3/51 = 12 ÷ 2,652 = 0.0045 (1/221)",
    "answer2": "Each clean file pulled leaves higher defect share",
    "answer2At": 692.63,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 676.79,
        "text": "Top: 4 × 3 = 12 · Bottom: 52 × 51 = 2,652",
        "tone": "teal"
      },
      {
        "t": 686.67,
        "text": "12 ÷ 2,652 = 0.0045 (simplifies to 1/221)",
        "tone": "gold"
      }
    ],
    "beats": [
      644.81,
      646.89,
      667.62,
      670.22,
      677.86
    ]
  },
  {
    "t0": 705.91,
    "kind": "trap",
    "heading": "Exam Trap: Mutually Exclusive ≠ Independent",
    "beats": [
      711.1,
      717.1
    ],
    "myth": {
      "t": 711.1,
      "label": "Common Mistake",
      "body": "Mutually exclusive = independent",
      "strikeAt": 716.9
    },
    "truth": {
      "t": 717.1,
      "label": "The Truth",
      "body": "They are exact opposites"
    }
  },
  {
    "t0": 719.5,
    "kind": "calcSum",
    "heading": "Mutually Exclusive Means Dependent",
    "given": {
      "t": 719.5,
      "text": "One loan account"
    },
    "steps": [
      {
        "t": 721.7,
        "text": "Never Standard and Loss together",
        "tone": "teal"
      },
      {
        "t": 729.3,
        "text": "Told it is Standard: P(Loss)?",
        "tone": "gold"
      },
      {
        "t": 737.5,
        "text": "P(Loss) drops to 0",
        "text2": "P(Loss) = 0: one changed the other",
        "text2At": 739.5,
        "tone": "coral"
      },
      {
        "t": 743.4,
        "text": "Strongly dependent",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 754.9,
      "text": "Exclusive blocks the other · Independent ignores it",
      "tone": "teal"
    },
    "beats": [
      721.7,
      729.3,
      737.5,
      739.5,
      743.4,
      749.6,
      754.9
    ]
  }
];
