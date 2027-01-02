window.ABM_A06_CHAPTERS = window.ABM_A06_CHAPTERS || {};
window.ABM_A06_CHAPTERS[3] = [
  {
    "t0": 530.66,
    "kind": "cards",
    "heading": "Mean Deviation (Average Deviation)",
    "cards": [
      {
        "t": 530.66,
        "title": "Every Item",
        "body": "Uses all observations",
        "tone": "teal",
        "label": "Every Item"
      },
      {
        "t": 542.98,
        "title": "Formula",
        "body": "Mean of |x − Average|",
        "tone": "gold",
        "label": "Formula"
      },
      {
        "t": 555.26,
        "title": "Why |x − A|?",
        "body": "Plain gaps cancel to 0",
        "tone": "coral",
        "label": "Why |x − A|?"
      }
    ],
    "beats": [
      536.63,
      549.12,
      556.86,
      563.48
    ]
  },
  {
    "t0": 568.56,
    "kind": "calcSum",
    "heading": "Mean Deviation from Mean",
    "given": {
      "t": 568.56,
      "text": "10, 12, 14, 18, 26 (n = 5)"
    },
    "steps": [
      {
        "t": 578.08,
        "text": "Mean = 80 ÷ 5 = 16 lakh",
        "tone": "teal"
      },
      {
        "t": 589.6,
        "text": "Gaps from 16: 6, 4, 2, 2, 10",
        "tone": "teal",
        "text2": "Sum of |gaps| = 6+4+2+2+10 = 24",
        "text2At": 601
      },
      {
        "t": 607.28,
        "text": "MD = 24 ÷ 5 = ₹4.8 lakh",
        "tone": "gold"
      },
      {
        "t": 622,
        "text": "Check: 12 below + 12 above = 24 → 4.8",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 603.7,
      "presses": [
        {
          "t": 610.2,
          "k": "2"
        },
        {
          "t": 610.48,
          "k": "4"
        },
        {
          "t": 610.76,
          "k": "÷"
        },
        {
          "t": 611.04,
          "k": "5"
        },
        {
          "t": 611.32,
          "k": "="
        }
      ]
    },
    "beats": [
      573.32,
      583.84,
      596.45,
      607.3,
      613.98,
      625.277
    ]
  },
  {
    "t0": 634.477,
    "kind": "calcSum",
    "heading": "Coefficient of Mean Deviation",
    "given": {
      "t": 634.477,
      "text": "MD = ₹4.8 L · Mean = ₹16 L"
    },
    "steps": [
      {
        "t": 642.997,
        "text": "Coeff = 4.8 ÷ 16 = 0.30",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 642.997,
      "presses": [
        {
          "t": 642.997,
          "k": "4"
        },
        {
          "t": 643.277,
          "k": "."
        },
        {
          "t": 643.557,
          "k": "8"
        },
        {
          "t": 643.837,
          "k": "÷"
        },
        {
          "t": 644.117,
          "k": "1"
        },
        {
          "t": 644.397,
          "k": "6"
        },
        {
          "t": 644.677,
          "k": "="
        }
      ]
    },
    "beats": [
      640.967
    ]
  },
  {
    "t0": 648.277,
    "kind": "calcSum",
    "heading": "MD from Median (Always Least)",
    "given": {
      "t": 658.797,
      "text": "10, 12, 14, 18, 26 · Median = 14"
    },
    "steps": [
      {
        "t": 663.177,
        "text": "Gaps: 4, 2, 0, 4, 12 → Sum = 22",
        "tone": "teal"
      },
      {
        "t": 678.157,
        "text": "MD = 22 ÷ 5 = ₹4.4 L (< 4.8 L)",
        "tone": "gold"
      },
      {
        "t": 693.5,
        "text": "Rule: MD is always least from Median",
        "tone": "teal"
      },
      {
        "t": 704.277,
        "text": "Coeff = 4.4 ÷ 14 = 0.3143",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 676.377,
      "presses": [
        {
          "t": 682.337,
          "k": "2"
        },
        {
          "t": 682.617,
          "k": "2"
        },
        {
          "t": 682.897,
          "k": "÷"
        },
        {
          "t": 683.177,
          "k": "5"
        },
        {
          "t": 683.457,
          "k": "="
        }
      ]
    },
    "beats": [
      649.767,
      655.147,
      661.207,
      669.957,
      679.727,
      688.167,
      698.227,
      706.567
    ]
  },
  {
    "t0": 710.017,
    "kind": "question",
    "heading": "Your Turn · Mean Deviation",
    "question": "Counts: 12, 16, 20, 32. Find MD from Mean and its Coefficient.",
    "hold": {
      "start": 723.217,
      "end": 748.217,
      "dur": 25
    },
    "revealAt": 748.537,
    "answer": "Mean = 20 · MD = 6 · Coeff = 0.30",
    "answer2": "Gaps 8 + 4 + 0 + 12 = 24 → 24 ÷ 4 = 6",
    "answer2At": 757.197,
    "answerTone": "gold",
    "beats": [
      714.677,
      721.417,
      752.597,
      759.657,
      763.397,
      768.787,
      777.867,
      784.477
    ],
    "answer3": "MD = 24 ÷ 4 = 6 · Coeff = 6 ÷ 20 = 0.30",
    "answer3At": 767,
    "answer4": "Check: 12 below + 12 above = 24 → MD = 6",
    "answer4At": 777
  },
  {
    "t0": 787.537,
    "kind": "calcSum",
    "heading": "Grouped Mean Deviation",
    "given": {
      "t": 787.537,
      "text": "Grouped table · 4 classes · N = 20",
      "text2": "10–50 · f: 4, 6, 6, 4 · N = 20",
      "text2At": 798.5
    },
    "steps": [
      {
        "t": 807.377,
        "text": "Midpoints 15,25,35,45 → Mean = 30",
        "tone": "teal"
      },
      {
        "t": 819.537,
        "text": "|d| from 30: 15, 5, 5, 15",
        "tone": "teal",
        "text2": "Σf|d| = 60 + 30 + 30 + 60 = 180",
        "text2At": 830.5
      },
      {
        "t": 840.817,
        "text": "MD = 180 ÷ 20 = ₹9 L · Coeff = 0.30",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 840.817,
      "presses": [
        {
          "t": 841.637,
          "k": "1"
        },
        {
          "t": 841.917,
          "k": "8"
        },
        {
          "t": 842.197,
          "k": "0"
        },
        {
          "t": 842.477,
          "k": "÷"
        },
        {
          "t": 842.757,
          "k": "2"
        },
        {
          "t": 843.037,
          "k": "0"
        },
        {
          "t": 843.317,
          "k": "="
        }
      ]
    },
    "beats": [
      790.657,
      800.607,
      809.537,
      815.637,
      824.527,
      831.907,
      835.777,
      839.027,
      848.377
    ]
  },
  {
    "t0": 856.737,
    "kind": "trap",
    "heading": "Mean Deviation's Flaw",
    "myth": {
      "t": 856.737,
      "title": "Why MD Stops Here",
      "body": "Ignoring ± signs blocks algebra & fails open ends",
      "strikeAt": 866.777,
      "label": "Why MD Stops Here"
    },
    "truth": {
      "t": 875.297,
      "title": "Next Class Solution",
      "body": "Square deviations → Variance & Standard Deviation",
      "tone": "gold",
      "label": "Next Class Solution"
    },
    "beats": [
      865.757,
      880.507
    ]
  }
];
