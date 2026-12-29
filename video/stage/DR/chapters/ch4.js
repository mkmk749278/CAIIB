window.DR_CHAPTERS = window.DR_CHAPTERS || {};
window.DR_CHAPTERS[4] = [
  {
    "t0": 522.18,
    "kind": "cards",
    "heading": "Duration Gap Inputs",
    "cards": [
      {
        "t": 522.18,
        "label": "Assets",
        "body": "₹5,000 cr · MDA 3.0y",
        "tone": "gold"
      },
      {
        "t": 534.66,
        "label": "Liabilities",
        "body": "₹4,000 cr · MDL 1.5y",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 524.8,
        "text": "But what happens to",
        "tone": "gold"
      },
      {
        "t": 527.8,
        "text": "For this we need",
        "tone": "teal"
      },
      {
        "t": 530.0,
        "text": "The assets are five",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 537.7,
    "kind": "cards",
    "heading": "Duration Gap · Proportion Rule",
    "cards": [
      {
        "t": 537.7,
        "label": "Don't Subtract",
        "body": "L ≠ A (smaller base)",
        "tone": "coral"
      },
      {
        "t": 545.2,
        "label": "Formula",
        "body": "DG = MDA − (L/A) × MDL",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 549.5,
    "kind": "question",
    "heading": "Duration Gap Sum",
    "question": "DG = MDA − (L/A) × MDL = ?",
    "hold": {
      "start": 551.4,
      "end": 571.4,
      "dur": 20.0
    },
    "subPrompt": {
      "t": 550.5,
      "text": "Pause & compute"
    }
  },
  {
    "t0": 571.84,
    "kind": "cards",
    "heading": "Answer · DG = 1.80y",
    "cards": [
      {
        "t": 571.84,
        "label": "Weight",
        "body": "4,000 ÷ 5,000 = 0.8",
        "tone": "teal"
      },
      {
        "t": 574.104,
        "label": "DG",
        "body": "3.0 − 1.2 = 1.80y",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 574.8,
        "text": "Times one and a",
        "tone": "gold"
      },
      {
        "t": 577.2,
        "text": "Three minus one point",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 580.68,
    "kind": "question",
    "heading": "ΔMVE · +2% Shock",
    "question": "A=₹5,000 cr, DG=1.80, Δr=+2%. Loss?",
    "hold": {
      "start": 584.92,
      "end": 602.92,
      "dur": 18.0
    },
    "subPrompt": {
      "t": 582.18,
      "text": "Pause & compute"
    },
    "foots": [
      {
        "t": 583.2,
        "text": "How much value do",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 603.08,
    "kind": "cards",
    "heading": "Answer · −₹180 cr",
    "cards": [
      {
        "t": 603.08,
        "label": "% Drop",
        "body": "1.80 × 2% = 3.6%",
        "tone": "gold"
      },
      {
        "t": 608.72,
        "label": "Rupee Loss",
        "body": "3.6% × 5,000 = ₹180 cr",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 610.76,
    "kind": "question",
    "heading": "EBLR Reset Ceiling",
    "question": "Home loan on EBLR. Max reset wait?",
    "hold": {
      "start": 623.84,
      "end": 629.84,
      "dur": 6.0
    },
    "subPrompt": {
      "t": 612.26,
      "text": "Pause & answer"
    },
    "foots": [
      {
        "t": 613.6,
        "text": "Rates have fallen, and",
        "tone": "gold"
      },
      {
        "t": 617.6,
        "text": "It is an EBLR",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 630.04,
    "kind": "cards",
    "heading": "EBLR vs MCLR Reset",
    "cards": [
      {
        "t": 630.04,
        "label": "EBLR",
        "body": "≤ 3 months",
        "tone": "teal"
      },
      {
        "t": 634.24,
        "label": "MCLR",
        "body": "Up to 1 year",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 636.3,
        "text": "It may have to",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 639.24,
    "kind": "list",
    "heading": "Four Benchmarks in Order",
    "items": [
      {
        "t": 639.24,
        "text": "1. BPLR (legacy)",
        "tone": "teal"
      },
      {
        "t": 640.3,
        "text": "2. Base Rate",
        "tone": "gold"
      },
      {
        "t": 645.32,
        "text": "3. MCLR",
        "tone": "teal"
      },
      {
        "t": 646.86,
        "text": "4. EBLR (Oct 2019)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 649.88,
    "kind": "question",
    "heading": "Table 8 · Interest Rate Swap",
    "question": "Floating loans, rates ↓. Pay or receive fixed?",
    "hold": {
      "start": 662.1,
      "end": 670.1,
      "dur": 8.0
    },
    "subPrompt": {
      "t": 651.38,
      "text": "Pause & answer"
    },
    "foots": [
      {
        "t": 653.2,
        "text": "Many of our loans",
        "tone": "gold"
      },
      {
        "t": 654.9,
        "text": "If rates fall, we",
        "tone": "teal"
      },
      {
        "t": 657.2,
        "text": "He wants to protect",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 670.1,
    "kind": "cards",
    "heading": "Swap Answer · Receive Fixed",
    "cards": [
      {
        "t": 670.1,
        "label": "Action",
        "body": "Receive fixed leg",
        "tone": "teal"
      },
      {
        "t": 671.9,
        "label": "Why",
        "body": "Steady inflow offsets drop",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 675.28,
    "kind": "cards",
    "heading": "IRRBB Outlier Threshold",
    "cards": [
      {
        "t": 675.28,
        "label": "Current",
        "body": "200 bps → >20% NW",
        "tone": "gold"
      },
      {
        "t": 685.68,
        "label": "Basel (No Date)",
        "body": "15% of Tier 1 capital",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 678.1,
        "text": "Think of a shock",
        "tone": "gold"
      },
      {
        "t": 679.9,
        "text": "If the bank would",
        "tone": "teal"
      },
      {
        "t": 690.5,
        "text": "Some notes say it",
        "tone": "gold"
      },
      {
        "t": 694.5,
        "text": "It has no starting",
        "tone": "teal"
      }
    ]
  }
];
