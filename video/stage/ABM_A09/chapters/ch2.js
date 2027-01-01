window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[2] = [
  {
    "t0": 306.8,
    "kind": "calcSum",
    "heading": "Addition Rule: Mutually Exclusive (OR)",
    "given": {
      "t": 306.8,
      "text": "20 Applications: 8 Salaried · 5 Self-Employed · 7 Pensioner"
    },
    "steps": [
      {
        "t": 329.42,
        "text": "Cannot overlap → 'OR' means simple addition",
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
        "t": 315.0,
        "text": "No borrower sits in two buckets at once",
        "tone": "teal"
      },
      {
        "t": 321.54,
        "text": "Find P(Salaried or Self-Employed)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 352.0,
    "kind": "trap",
    "heading": "General Addition Rule: Subtract the Overlap",
    "wrong": "30 + 20 = 50% (counts 10 files twice!)",
    "wrongAt": 369.86,
    "strikeAt": 385.64,
    "right": "P(A or B) = P(A) + P(B) − P(A and B)",
    "rightAt": 390.94,
    "subBeats": [
      {
        "t": 352.0,
        "text": "100 files: 30 Late KYC, 20 Missing Proof, 10 Both",
        "tone": "teal"
      },
      {
        "t": 361.82,
        "text": "10 files carry both documentation defects",
        "tone": "gold"
      },
      {
        "t": 378.36,
        "text": "10 overlapping files were counted twice",
        "tone": "coral"
      },
      {
        "t": 400.96,
        "text": "Subtract the overlap once for non-exclusive events",
        "tone": "teal"
      },
      {
        "t": 409.46,
        "text": "30 + 20 − 10 = 40 files with a defect",
        "tone": "gold"
      },
      {
        "t": 419.15,
        "text": "40 ÷ 100 = 0.40 (40%, not 50%)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 426.16,
    "kind": "question",
    "heading": "Your Turn: General Addition Rule",
    "question": "50 SME loans: 20 delayed GST, 15 high card usage, 5 both. P(at least one flag)?",
    "subPrompt": {
      "t": 435.64,
      "text": "Add both flags, trim the 5 overlap, divide by 50"
    },
    "hold": {
      "start": 443.68,
      "end": 453.68
    },
    "revealAt": 453.96,
    "answer": "20 + 15 − 5 = 30 → 30 ÷ 50 = 0.60 (60%)",
    "answer2": "Subtracting overlap prevents double-counting risk",
    "answer2At": 472.48,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 464.28,
        "text": "Forgetting −5 gives 0.70 (10% too high)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 480.32,
    "kind": "calcSum",
    "heading": "Multiplication Rule: Independent Events (AND)",
    "given": {
      "t": 480.32,
      "text": "PAN Check = 90% (0.90) · Bureau Score = 80% (0.80)"
    },
    "steps": [
      {
        "t": 505.86,
        "text": "OR adds & trims overlap · AND multiplies",
        "tone": "teal"
      },
      {
        "t": 521.16,
        "text": "0.90 × 0.80 = 0.72 (72% pass both)",
        "tone": "gold"
      },
      {
        "t": 533.12,
        "text": "Two fair dice, both 3: 1/6 × 1/6 = 1/36",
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
        "text": "Two separate digital checks before loan clearance",
        "tone": "teal"
      },
      {
        "t": 498.1,
        "text": "One server has zero effect on the other",
        "tone": "gold"
      },
      {
        "t": 514.5,
        "text": "P(A and B) = P(A) × P(B) for independent events",
        "tone": "teal"
      },
      {
        "t": 541.41,
        "text": "First die does not influence the second die",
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
    ]
  },
  {
    "t0": 705.91,
    "kind": "trap",
    "heading": "Exam Trap: Mutually Exclusive ≠ Independent",
    "wrong": "Mutually exclusive events are independent",
    "wrongAt": 705.91,
    "strikeAt": 718.31,
    "right": "Mutually exclusive blocks · Independent ignores",
    "rightAt": 744.39,
    "subBeats": [
      {
        "t": 719.53,
        "text": "A loan cannot be Standard and Loss together",
        "tone": "teal"
      },
      {
        "t": 729.29,
        "text": "If Standard, P(Loss) drops straight to 0",
        "tone": "coral"
      },
      {
        "t": 738.23,
        "text": "Knowing one happened completely changed the other",
        "tone": "gold"
      },
      {
        "t": 743.37,
        "text": "Non-zero mutually exclusive events are strongly dependent",
        "tone": "gold"
      },
      {
        "t": 752.17,
        "text": "Hook: mutually exclusive blocks, independent ignores",
        "tone": "teal"
      }
    ]
  }
];
