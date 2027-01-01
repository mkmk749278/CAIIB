window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[3] = [
  {
    "t0": 432.68,
    "kind": "list",
    "heading": "Lucknow Book \u00b7 80 Loans (\u20b9L \u00b7 f \u00b7 cf)",
    "items": [
      {
        "t": 450.08,
        "text": "0\u201310:  f = 5  |  cf = 5",
        "tone": "neutral"
      },
      {
        "t": 454.11,
        "text": "10\u201320:  f = 13  |  cf = 18",
        "tone": "neutral"
      },
      {
        "t": 457.82,
        "text": "20\u201330:  f = 27  |  cf = 45",
        "tone": "gold"
      },
      {
        "t": 461.36,
        "text": "30\u201340:  f = 20  |  cf = 65",
        "tone": "teal"
      },
      {
        "t": 464.27,
        "text": "40\u201350:  f = 15  |  cf = 80",
        "tone": "neutral"
      }
    ],
    "foots": [
      {
        "t": 466.62,
        "text": "Build less-than CF column first",
        "tone": "teal"
      },
      {
        "t": 483.04,
        "text": "Grouped median uses N \u00f7 2 = 40",
        "tone": "gold"
      },
      {
        "t": 485.65,
        "text": "For a continuous grouped series",
        "tone": "teal"
      },
      {
        "t": 492.91,
        "text": "Here eighty divided by two",
        "tone": "teal"
      },
      {
        "t": 495.42,
        "text": "First CF \u2265 40 is 45 \u2192 class 20\u201330",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 509.86,
    "kind": "calcSum",
    "heading": "Grouped Median Formula",
    "steps": [
      {
        "t": 509.86,
        "label": "Formula",
        "text": "L + ((N/2 \u2212 cf) \u00f7 f) \u00d7 h",
        "tone": "gold"
      },
      {
        "t": 528.26,
        "label": "Values",
        "text": "L=20, N/2=40, f=27, h=10",
        "tone": "teal"
      },
      {
        "t": 542.02,
        "label": "Watch Out",
        "text": "Which cf goes in?",
        "tone": "coral"
      },
      {
        "t": 549.3,
        "label": "Preceding cf",
        "text": "cf = 18 (never 45!)",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 520.11,
        "text": "The top of that fraction",
        "tone": "teal"
      },
      {
        "t": 525.93,
        "text": "The bottom is the median",
        "tone": "teal"
      },
      {
        "t": 556.58,
        "text": "Using 45 gives negative 40 \u2212 45",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 568.58,
    "kind": "calcSum",
    "heading": "Lucknow Grouped Median \u00b7 Solve",
    "steps": [
      {
        "t": 568.58,
        "label": "Step 1",
        "text": "40 \u2212 18 = 22",
        "tone": "neutral"
      },
      {
        "t": 574.93,
        "label": "Step 2",
        "text": "22 \u00f7 27 \u00d7 10 = 8.15",
        "tone": "teal"
      },
      {
        "t": 580.92,
        "label": "Median",
        "text": "20 + 8.15 = \u20b928.15L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 587.14,
        "text": "Check from top: 30 \u2212 (5\u00f727)\u00d710",
        "tone": "teal"
      },
      {
        "t": 591.53,
        "text": "Forty-five minus forty leaves five",
        "tone": "teal"
      },
      {
        "t": 600.36,
        "text": "30 \u2212 1.85 = \u20b928.15L \u2713",
        "tone": "gold"
      },
      {
        "t": 606.97,
        "text": "Remember preceding cumulative freq",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 611.76,
    "kind": "cards",
    "heading": "Boundary Rule \u00b7 Exclusive vs Inclusive",
    "cards": [
      {
        "t": 611.76,
        "label": "Exclusive",
        "big": "10\u201320, 20\u201330",
        "sub": "No gap \u00b7 L = 20",
        "tone": "teal"
      },
      {
        "t": 624.32,
        "label": "Inclusive",
        "big": "11\u201320, 21\u201330",
        "sub": "Subtract 0.5 \u2192 20.5",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 635.87,
        "text": "Always use true lower boundary L",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 645.67,
    "kind": "calcSum",
    "heading": "Grouped First Quartile (Q1)",
    "steps": [
      {
        "t": 645.67,
        "label": "Target",
        "text": "Replace N/2 with N/4",
        "tone": "neutral"
      },
      {
        "t": 655.2,
        "label": "Q1 Class",
        "text": "80 \u00f7 4 = 20 \u2192 class 20\u201330",
        "tone": "teal"
      },
      {
        "t": 673.03,
        "label": "Compute",
        "text": "(20 \u2212 18) \u00f7 27 \u00d7 10 = 0.74",
        "tone": "teal"
      },
      {
        "t": 683.67,
        "label": "Result",
        "text": "20 + 0.74 = \u20b920.74L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 689.91,
        "text": "For Q3, target = 3N/4 = 60",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 699.95,
    "kind": "question",
    "heading": "Your Turn \u00b7 Grouped Q3",
    "question": "Find Q3 on Lucknow's 80-loan table (3N/4 = 60)",
    "subPrompt": {
      "t": 702.45,
      "text": "CF: 5, 18, 45, 65, 80 (width 10)"
    },
    "hold": {
      "start": 708.554,
      "dur": 30.0
    },
    "foots": [
      {
        "t": 707.2,
        "text": "Stop the video if you",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 738.79,
    "kind": "calcSum",
    "heading": "Check \u00b7 Grouped Q3",
    "steps": [
      {
        "t": 738.79,
        "label": "Q3 Class",
        "text": "CF 65 \u2265 60 \u2192 30\u201340 (L=30)",
        "tone": "teal"
      },
      {
        "t": 752.83,
        "label": "Compute",
        "text": "(60 \u2212 45) \u00f7 20 \u00d7 10 = 7.50",
        "tone": "teal"
      },
      {
        "t": 762.27,
        "label": "Result",
        "text": "30 + 7.50 = \u20b937.50L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 767.77,
        "text": "Check: 40 \u2212 (5\u00f720)\u00d710 = 37.50 \u2713",
        "tone": "gold"
      }
    ]
  }
];
