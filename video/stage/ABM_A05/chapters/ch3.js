window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[3] = [
  {
    "t0": 432.68,
    "kind": "list",
    "heading": "Lucknow Book · 80 Loans (₹L · f · cf)",
    "items": [
      {
        "t": 450.08,
        "text": "0–10:  f = 5  |  cf = 5",
        "tone": "neutral"
      },
      {
        "t": 454.11,
        "text": "10–20:  f = 13  |  cf = 18",
        "tone": "neutral"
      },
      {
        "t": 457.82,
        "text": "20–30:  f = 27  |  cf = 45",
        "tone": "gold"
      },
      {
        "t": 461.36,
        "text": "30–40:  f = 20  |  cf = 65",
        "tone": "teal"
      },
      {
        "t": 464.27,
        "text": "40–50:  f = 15  |  cf = 80",
        "tone": "neutral"
      }
    ],
    "foots": [
      {
        "t": 441.18,
        "text": "Exclusive: no gap between classes",
        "tone": "gold"
      },
      {
        "t": 449.68,
        "text": "0–10: 5 · 10–20: 13",
        "tone": "teal"
      },
      {
        "t": 458.18,
        "text": "20–30: 27 · 30–40: 20 · 40–50: 15",
        "tone": "gold"
      },
      {
        "t": 466.62,
        "text": "Cumulative column comes first",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 472,
    "kind": "calcSum",
    "heading": "Locate the Median Class (N = 80)",
    "steps": [
      {
        "t": 472,
        "text": "Less-than CF: 5, 18, 45, 65, 80",
        "tone": "neutral"
      },
      {
        "t": 483.5,
        "text": "Continuous series: N ÷ 2 = 80 ÷ 2 = 40",
        "tone": "teal"
      },
      {
        "t": 495,
        "text": "5 < 40,  18 < 40,  45 ≥ 40 ✓",
        "tone": "teal"
      },
      {
        "t": 503,
        "text": "First CF ≥ 40 is 45 → Class 20–30",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 486,
        "text": "Use N ÷ 2 for grouped data — not (N + 1) ÷ 2",
        "tone": "teal"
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
        "text": "Formula: L + ((N/2 − cf) ÷ f) × h",
        "tone": "gold"
      },
      {
        "t": 528.26,
        "text": "Values: L=20, N/2=40, f=27, h=10",
        "tone": "teal"
      },
      {
        "t": 542.02,
        "text": "Watch Out: Which cf goes in?",
        "tone": "coral"
      },
      {
        "t": 549.3,
        "text": "Preceding cf = 18 (never 45!)",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 520.11,
        "text": "Top: N ÷ 2 minus preceding cf",
        "tone": "gold"
      },
      {
        "t": 525.93,
        "text": "Bottom: median class frequency",
        "tone": "teal"
      },
      {
        "t": 534.43,
        "text": "N ÷ 2 = 40 · f = 27 · h = 10",
        "tone": "gold"
      },
      {
        "t": 542.93,
        "text": "Where officers lose marks: cf",
        "tone": "teal"
      },
      {
        "t": 551.43,
        "text": "cf of the class just before",
        "tone": "gold"
      },
      {
        "t": 556.58,
        "text": "40 − 45 turns negative",
        "tone": "teal"
      },
      {
        "t": 565.08,
        "text": "Negative? You took the wrong row",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 568.58,
    "kind": "calcSum",
    "heading": "Lucknow Grouped Median · Solve",
    "steps": [
      {
        "t": 568.58,
        "text": "40 − 18 = 22",
        "tone": "neutral"
      },
      {
        "t": 574.93,
        "text": "22 ÷ 27 × 10 = 8.15",
        "tone": "teal"
      },
      {
        "t": 580.92,
        "text": "Median: 20 + 8.15 = ₹28.15L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 577.08,
        "text": "0.8148 × 10 = 8.15, + 20 = 28.15",
        "tone": "gold"
      },
      {
        "t": 587.14,
        "text": "Check from the top of 20–30",
        "tone": "teal"
      },
      {
        "t": 591.53,
        "text": "45 − 40 = 5 · 5 ÷ 27 × 10 = 1.85",
        "tone": "gold"
      },
      {
        "t": 600.36,
        "text": "30 − 1.85 = 28.15 ✓",
        "tone": "teal"
      },
      {
        "t": 606.97,
        "text": "Preceding cf: one row up",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 611.76,
    "kind": "cards",
    "heading": "Boundary Rule · Exclusive vs Inclusive",
    "cards": [
      {
        "t": 611.76,
        "label": "Exclusive",
        "big": "10–20, 20–30",
        "sub": "No gap · L = 20",
        "tone": "teal"
      },
      {
        "t": 624.32,
        "label": "Inclusive",
        "big": "11–20, 21–30",
        "sub": "Subtract 0.5 → 20.5",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 620.26,
        "text": "20 is already the true boundary",
        "tone": "gold"
      },
      {
        "t": 628.76,
        "text": "Gap 11–20, 21–30: 21 − 0.5",
        "tone": "teal"
      },
      {
        "t": 635.87,
        "text": "L = 20.5 · width stays 10",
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
        "text": "Target: Replace N/2 with N/4",
        "tone": "neutral"
      },
      {
        "t": 655.2,
        "text": "Q1 Class: 80 ÷ 4 = 20 → class 20–30",
        "tone": "teal"
      },
      {
        "t": 673.03,
        "text": "Compute: (20 − 18) ÷ 27 × 10 = 0.74",
        "tone": "teal"
      },
      {
        "t": 683.67,
        "text": "Result: 20 + 0.74 = ₹20.74L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 654.17,
        "text": "80 ÷ 4 = 20 · first cf ≥ 20 is 45",
        "tone": "gold"
      },
      {
        "t": 662.67,
        "text": "L = 20 · cf = 18 · f = 27",
        "tone": "teal"
      },
      {
        "t": 671.17,
        "text": "20 − 18 = 2 · 2 ÷ 27 = 0.0741",
        "tone": "gold"
      },
      {
        "t": 679.67,
        "text": "0.74 + 20 = ₹20.74 lakh",
        "tone": "teal"
      },
      {
        "t": 689.91,
        "text": "Q3: use 3N ÷ 4 = 60",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 699.95,
    "kind": "question",
    "heading": "Your Turn · Grouped Q3",
    "question": "Find Q3 on Lucknow's 80-loan table (3N/4 = 60)",
    "subPrompt": {
      "t": 702.45,
      "text": "CF: 5, 18, 45, 65, 80 (width 10)"
    },
    "hold": {
      "start": 708.554,
      "dur": 30,
      "end": 738.554
    },
    "foots": [
      {
        "t": 707.2,
        "text": "Pause to calculate now",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 738.79,
    "kind": "calcSum",
    "heading": "Check · Grouped Q3",
    "steps": [
      {
        "t": 738.79,
        "text": "Q3 Class: CF 65 ≥ 60 → 30–40 (L=30)",
        "tone": "teal"
      },
      {
        "t": 752.83,
        "text": "Compute: (60 − 45) ÷ 20 × 10 = 7.50",
        "tone": "teal"
      },
      {
        "t": 762.27,
        "text": "Result: 30 + 7.50 = ₹37.50L",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 747.29,
        "text": "cf = 45 · f = 20 · h = 10",
        "tone": "gold"
      },
      {
        "t": 755.79,
        "text": "15 ÷ 20 = 0.75 · × 10 = 7.5",
        "tone": "teal"
      },
      {
        "t": 764.29,
        "text": "Q3 = ₹37.50 lakh",
        "tone": "gold"
      },
      {
        "t": 767.77,
        "text": "Check: 65 − 60 = 5 · 5 ÷ 20 × 10 = 2.5",
        "tone": "teal"
      },
      {
        "t": 776.27,
        "text": "40 − 2.5 = 37.5 ✓",
        "tone": "gold"
      }
    ]
  }
];
