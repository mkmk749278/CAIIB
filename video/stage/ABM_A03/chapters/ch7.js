window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[7] = [
  {
    "t0": 2028.69,
    "kind": "question",
    "heading": "Exam Round \u00b7 Q1 of 5",
    "question": "For any numerical dataset, what is the algebraic sum of deviations taken from the arithmetic mean?",
    "subPrompt": {
      "t": 2038.0,
      "text": "5-second check"
    },
    "hold": {
      "start": 2042.033,
      "end": 2047.033,
      "dur": 5.0
    }
  },
  {
    "t0": 2047.41,
    "kind": "cards",
    "heading": "Exam A1 \u00b7 Always Zero",
    "cards": [
      {
        "t": 2047.41,
        "label": "Sum of Deviations",
        "big": "\u03a3(x \u2212 x\u0304) = 0",
        "sub": "Positives and negatives cancel exactly",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 2048.3,
        "text": "Check the mean",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2054.65,
    "kind": "question",
    "heading": "Exam Round \u00b7 Q2 of 5",
    "question": "8 ATM loads average \u20b915L. Every load doubles (\u00d72). New mean?",
    "subPrompt": {
      "t": 2062.0,
      "text": "Change of scale"
    },
    "hold": {
      "start": 2066.103,
      "end": 2071.103,
      "dur": 5.0
    },
    "foots": [
      {
        "t": 2055.82,
        "text": "Check the mean",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2071.39,
    "kind": "cards",
    "heading": "Exam A2 \u00b7 \u20b930 Lakh",
    "cards": [
      {
        "t": 2071.39,
        "label": "Change of Scale",
        "big": "\u20b915L \u00d7 2 = \u20b930L",
        "sub": "Mean scales by the exact same factor",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 2073.16,
        "text": "Multiply carefully",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2080.51,
    "kind": "question",
    "heading": "Exam Round \u00b7 Q3 of 5",
    "question": "Step-deviation: assumed mean A = 45, class width i = 10.",
    "subPrompt": {
      "t": 2092.0,
      "text": "x\u0304 = A + (\u03a3fd \u00f7 N) \u00d7 i"
    },
    "hold": {
      "start": 2096.303,
      "end": 2111.303,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 2094.3,
        "text": "Solve step by step",
        "tone": "teal"
      }
    ],
    "question2At": 2088.5,
    "question2": "A = 45, i = 10, N = 50, \u03a3(f \u00d7 d) = \u221215. Find the mean."
  },
  {
    "t0": 2111.49,
    "kind": "calcSum",
    "heading": "Exam A3 \u00b7 42",
    "given": {
      "t": 2111.49,
      "text": "A = 45  \u00b7  i = 10  \u00b7  N = 50  \u00b7  \u03a3fd = \u221215"
    },
    "steps": [
      {
        "t": 2113.0,
        "text": "\u221215 \u00f7 50 = \u22120.3   \u2192   \u22120.3 \u00d7 10 = \u22123",
        "tone": "teal"
      },
      {
        "t": 2119.0,
        "text": "45 + (\u22123) = 42",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 2124.65,
    "kind": "question",
    "heading": "Exam Round \u00b7 Q4 of 5",
    "question": "Top row: '\u20b950 lakh and above'. Can you compute exact mean?",
    "subPrompt": {
      "t": 2132.0,
      "text": "Open-ended rule"
    },
    "hold": {
      "start": 2136.263,
      "end": 2143.263,
      "dur": 7.0
    },
    "foots": [
      {
        "t": 2125.92,
        "text": "Follow the board",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2143.45,
    "kind": "cards",
    "heading": "Exam A4 \u00b7 No (Open-Ended Class)",
    "cards": [
      {
        "t": 2143.45,
        "label": "No Upper Limit",
        "big": "No Fixed Midpoint",
        "sub": "Exact mean cannot be computed without guessing",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 2150.87,
    "kind": "question",
    "heading": "Exam Round \u00b7 Q5 of 5",
    "question": "Fee \u20b9500 (6), \u20b91,000 (10), \u20b91,500 (4). Find mean fee.",
    "subPrompt": {
      "t": 2160.0,
      "text": "Sum products \u00f7 20"
    },
    "hold": {
      "start": 2163.773,
      "end": 2178.773,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 2161.34,
        "text": "Solve step by step",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2179.07,
    "kind": "calcSum",
    "heading": "Exam A5 \u00b7 \u20b9950 per Account",
    "given": {
      "t": 2179.07,
      "text": "Total accounts = 6 + 10 + 4 = 20"
    },
    "steps": [
      {
        "t": 2180.5,
        "text": "6\u00d7500 = 3,000,  10\u00d71,000 = 10,000,  4\u00d71,500 = 6,000",
        "tone": "neutral"
      },
      {
        "t": 2189.0,
        "text": "Total = \u20b919,000   \u2192   19,000 \u00f7 20 = \u20b9950",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 2181.18,
        "text": "Multiply carefully",
        "tone": "teal"
      },
      {
        "t": 2189.86,
        "text": "Divide by total count",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 2195.77,
    "kind": "question",
    "heading": "Recall Check \u00b7 Close Your Eyes",
    "question": "Which four sums can you now solve with the arithmetic mean?",
    "subPrompt": {
      "t": 2198.5,
      "text": "Name all four in your head"
    },
    "hold": {
      "start": 2200.243,
      "end": 2212.243,
      "dur": 12.0
    }
  },
  {
    "t0": 2212.53,
    "kind": "mindMap",
    "heading": "Class Map \u00b7 Four Sums & Four Warnings",
    "hubTitle": "Arithmetic Mean",
    "doneAt": 2228.5,
    "branches": [
      {
        "t": 2212.53,
        "label": "Simple & Grouped",
        "body": "Midpoint \u00d7 f",
        "tone": "gold"
      },
      {
        "t": 2218.6,
        "label": "Missing Freq",
        "body": "Solve for x",
        "tone": "teal"
      },
      {
        "t": 2222.5,
        "label": "Wrong Entry",
        "body": "\u2212 wrong + right",
        "tone": "coral"
      },
      {
        "t": 2226.5,
        "label": "Combined",
        "body": "Weight by count",
        "tone": "gold"
      }
    ],
    "foots": []
  },
  {
    "t0": 2230.77,
    "kind": "list",
    "heading": "Four Warnings to Keep Close",
    "items": [
      {
        "t": 2232.8,
        "text": "1. Mean gaps sum to 0",
        "tone": "gold"
      },
      {
        "t": 2235.8,
        "text": "2. Tables: use midpoint",
        "tone": "teal"
      },
      {
        "t": 2238.5,
        "text": "3. Typo: total first",
        "tone": "coral"
      },
      {
        "t": 2242.0,
        "text": "4. Weight unequal groups",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 2246.27,
    "kind": "cards",
    "heading": "At-Home Practice \u00b7 Wrong Entry Repair",
    "cards": [
      {
        "t": 2246.27,
        "label": "15 Accounts",
        "big": "Mean = \u20b920L",
        "sub": "\u20b945L misread as \u20b915L",
        "tone": "gold"
      },
      {
        "t": 2254.0,
        "label": "At Home",
        "big": "Corrected Mean",
        "sub": "Solve on basic calculator",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2260.59,
    "kind": "safeEnd",
    "title": "Next Class Teaser",
    "body": "What about returns that multiply, or speeds and unit prices?",
    "title2At": 2271.0,
    "title2": "Beyond Addition",
    "body2At": 2271.0,
    "body2": "Geometric Mean and Harmonic Mean",
    "tone": "teal"
  },
  {
    "t0": 2281.55,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 2284.0,
    "tone": "gold"
  }
];
