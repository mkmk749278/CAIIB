window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[2] = [
  {
    "t0": 236.42,
    "kind": "cards",
    "heading": "Quartiles · Quarter-Cutters",
    "cards": [
      {
        "t": 236.42,
        "label": "Median",
        "big": "2 Halves",
        "sub": "50% below / above",
        "tone": "teal"
      },
      {
        "t": 250,
        "label": "Quartiles",
        "big": "4 Quarters",
        "sub": "25% in each part",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 244.92,
        "text": "Quartiles = quarter-cutters",
        "tone": "gold"
      },
      {
        "t": 253.42,
        "text": "Each part holds 25% of the data",
        "tone": "teal"
      },
      {
        "t": 262,
        "text": "4 slices need only 3 cuts",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 268.9,
    "kind": "cards",
    "heading": "Three Quartiles · Never Four",
    "cards": [
      {
        "t": 268.9,
        "label": "Q1",
        "big": "25th %ile",
        "sub": "First quarter",
        "tone": "teal"
      },
      {
        "t": 274.02,
        "label": "Q2 = Median",
        "big": "50th %ile",
        "sub": "Exact middle",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 278.84,
        "label": "Q3",
        "big": "75th %ile",
        "sub": "Third quarter",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 277.4,
        "text": "Q2 = Median · Q3 = 75th percentile",
        "tone": "gold"
      },
      {
        "t": 283.9,
        "text": "3 cuts = 4 equal slices",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 291.8,
    "kind": "calcSum",
    "heading": "Raw Quartiles · Position Rule",
    "steps": [
      {
        "t": 291.8,
        "text": "Sort small to large; count n",
        "tone": "neutral"
      },
      {
        "t": 301.62,
        "text": "Q1 Place: (n + 1) ÷ 4",
        "tone": "teal"
      },
      {
        "t": 308.82,
        "text": "Q3 Place: 3 × (n + 1) ÷ 4",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 300.3,
        "text": "Sort, count n, then find the place",
        "tone": "gold"
      },
      {
        "t": 308.8,
        "text": "Q1 at (n + 1) ÷ 4",
        "tone": "teal"
      },
      {
        "t": 311.41,
        "text": "Q3 at three times Q1's place",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 314.18,
    "kind": "question",
    "heading": "Your Turn · Raw Q1 & Q3 (n = 11)",
    "question": "2, 3, 5, 6, 8, 9, 10, 12, 15, 18, 20 min",
    "subPrompt": {
      "t": 316.68,
      "text": "Find Q1 and Q3 waiting times"
    },
    "hold": {
      "start": 332.74,
      "dur": 25,
      "end": 357.74
    },
    "foots": [
      {
        "t": 318.11,
        "text": "They are already sorted",
        "tone": "gold"
      },
      {
        "t": 319.27,
        "text": "2, 3, 5 …",
        "tone": "teal"
      },
      {
        "t": 322.27,
        "text": "6, 8, 9 …",
        "tone": "gold"
      },
      {
        "t": 325.19,
        "text": "10, 12, 15 …",
        "tone": "teal"
      },
      {
        "t": 328.17,
        "text": "18, 20",
        "tone": "gold"
      },
      {
        "t": 330.89,
        "text": "Find Q1 and Q3",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 358.02,
    "kind": "calcSum",
    "heading": "Check · Raw Q1 & Q3",
    "steps": [
      {
        "t": 358.02,
        "text": "Q1 Place: (11 + 1) ÷ 4 = 3rd → 5 min",
        "tone": "teal"
      },
      {
        "t": 363.88,
        "text": "Q3 Place: 3 × 3 = 9th → 15 min",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 364.77,
        "text": "9th value = 15 min",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 368.68,
    "kind": "cards",
    "heading": "Mode · Most Frequent Value",
    "cards": [
      {
        "t": 368.68,
        "label": "Definition",
        "big": "Highest Count",
        "sub": "Most common figure",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 388.19,
        "label": "Unique Edge",
        "big": "Works on Labels",
        "sub": "Categories too",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 377.18,
        "text": "Most frequent value = mode",
        "tone": "gold"
      },
      {
        "t": 385.68,
        "text": "Works on categories too",
        "tone": "teal"
      },
      {
        "t": 394.18,
        "text": "Housing, gold, vehicle, education",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 398.28,
    "kind": "cards",
    "heading": "Bimodal Trap · Never Average Ties",
    "cards": [
      {
        "t": 398.28,
        "label": "Tied Peaks",
        "big": "₹15L & ₹20L",
        "sub": "Both appear twice",
        "tone": "gold"
      },
      {
        "t": 409.62,
        "label": "Bimodal",
        "big": "Two Modes",
        "sub": "Both 15L and 20L",
        "tone": "teal"
      },
      {
        "t": 421.68,
        "label": "Exam Trap",
        "big": "Not ₹17.5L",
        "sub": "Never average ties",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 406.78,
        "text": "15 and 20 tie for the top",
        "tone": "gold"
      },
      {
        "t": 415.28,
        "text": "Two modes = bimodal",
        "tone": "teal"
      },
      {
        "t": 423.78,
        "text": "17.5 is not there",
        "tone": "gold"
      }
    ]
  }
];
