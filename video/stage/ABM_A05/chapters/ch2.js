window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[2] = [
  {
    "t0": 236.42,
    "kind": "cards",
    "heading": "Quartiles \u00b7 Quarter-Cutters",
    "cards": [
      {
        "t": 236.42,
        "label": "Median",
        "big": "2 Halves",
        "sub": "50% below / above",
        "tone": "teal"
      },
      {
        "t": 250.0,
        "label": "Quartiles",
        "big": "4 Quarters",
        "sub": "25% in each part",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 262.0,
        "text": "4 slices need only 3 cuts",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 268.9,
    "kind": "cards",
    "heading": "Three Quartiles \u00b7 Never Four",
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
        "t": 283.9,
        "text": "3 cuts = 4 equal slices",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 291.8,
    "kind": "calcSum",
    "heading": "Raw Quartiles \u00b7 Position Rule",
    "steps": [
      {
        "t": 291.8,
        "label": "Step 1",
        "text": "Sort small to large; count n",
        "tone": "neutral"
      },
      {
        "t": 301.62,
        "label": "Q1 Place",
        "text": "(n + 1) \u00f7 4 th item",
        "tone": "teal"
      },
      {
        "t": 308.82,
        "label": "Q3 Place",
        "text": "3 \u00d7 (n + 1) \u00f7 4 th item",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 311.41,
        "text": "The third quartile is at",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 314.18,
    "kind": "question",
    "heading": "Your Turn \u00b7 Raw Q1 & Q3 (n = 11)",
    "question": "2, 3, 5, 6, 8, 9, 10, 12, 15, 18, 20 min",
    "subPrompt": {
      "t": 316.68,
      "text": "Find Q1 and Q3 waiting times"
    },
    "hold": {
      "start": 332.74,
      "dur": 25.0
    },
    "foots": [
      {
        "t": 318.11,
        "text": "They are already sorted",
        "tone": "teal"
      },
      {
        "t": 319.27,
        "text": "First two three and five",
        "tone": "teal"
      },
      {
        "t": 322.27,
        "text": "Then six eight and nine",
        "tone": "teal"
      },
      {
        "t": 325.19,
        "text": "Then ten twelve and fifteen",
        "tone": "teal"
      },
      {
        "t": 328.17,
        "text": "And last eighteen and twenty",
        "tone": "teal"
      },
      {
        "t": 330.89,
        "text": "What are the first and",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 358.02,
    "kind": "calcSum",
    "heading": "Check \u00b7 Raw Q1 & Q3",
    "steps": [
      {
        "t": 358.02,
        "label": "Q1 Place",
        "text": "(11 + 1) \u00f7 4 = 3rd \u2192 5 min",
        "tone": "teal"
      },
      {
        "t": 363.88,
        "label": "Q3 Place",
        "text": "3 \u00d7 3 = 9th \u2192 15 min",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 364.77,
        "text": "Three times three is nine",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 368.68,
    "kind": "cards",
    "heading": "Mode \u00b7 Most Frequent Value",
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
    ]
  },
  {
    "t0": 398.28,
    "kind": "cards",
    "heading": "Bimodal Trap \u00b7 Never Average Ties",
    "cards": [
      {
        "t": 398.28,
        "label": "Tied Peaks",
        "big": "\u20b915L & \u20b920L",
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
        "big": "Not \u20b917.5L",
        "sub": "Never average ties",
        "tone": "coral",
        "highlight": true
      }
    ]
  }
];
