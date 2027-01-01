window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[7] = [
  {
    "t0": 2028.69,
    "kind": "question",
    "heading": "Exam Round · Q1 of 5",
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
    "heading": "Exam A1 · Always Zero",
    "cards": [
      {
        "t": 2047.41,
        "label": "Sum of Deviations",
        "big": "Σ(x − x̄) = 0",
        "sub": "Positives and negatives cancel exactly",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 2048.3,
        "text": "Positive & negative gaps cancel to 0",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2054.65,
    "kind": "question",
    "heading": "Exam Round · Q2 of 5",
    "question": "8 ATM loads average ₹15L. Every load doubles (×2). New mean?",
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
        "text": "8 ATM loads · Mean = ₹15 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2071.39,
    "kind": "cards",
    "heading": "Exam A2 · ₹30 Lakh",
    "cards": [
      {
        "t": 2071.39,
        "label": "Change of Scale",
        "big": "₹15L × 2 = ₹30L",
        "sub": "Mean scales by the exact same factor",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 2073.16,
        "text": "Scale ×2 → mean doubles to ₹30 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2080.51,
    "kind": "question",
    "heading": "Exam Round · Q3 of 5",
    "question": "Step-deviation: assumed mean A = 45, class width i = 10.",
    "subPrompt": {
      "t": 2092.0,
      "text": "x̄ = A + (Σfd ÷ N) × i"
    },
    "hold": {
      "start": 2096.303,
      "end": 2111.303,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 2094.3,
        "text": "A = 40, i = 10, N = 30, Σfd = −15",
        "tone": "teal"
      }
    ],
    "question2At": 2088.5,
    "question2": "A = 45, i = 10, N = 50, Σ(f × d) = −15. Find the mean."
  },
  {
    "t0": 2111.49,
    "kind": "calcSum",
    "heading": "Exam A3 · 42",
    "given": {
      "t": 2111.49,
      "text": "A = 45  ·  i = 10  ·  N = 50  ·  Σfd = −15"
    },
    "steps": [
      {
        "t": 2113.0,
        "text": "−15 ÷ 50 = −0.3   →   −0.3 × 10 = −3",
        "tone": "teal"
      },
      {
        "t": 2119.0,
        "text": "45 + (−3) = 42",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 2124.65,
    "kind": "question",
    "heading": "Exam Round · Q4 of 5",
    "question": "Top row: '₹50 lakh and above'. Can you compute exact mean?",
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
        "text": "Top class: ₹50 lakh and above",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2143.45,
    "kind": "cards",
    "heading": "Exam A4 · No (Open-Ended Class)",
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
    "heading": "Exam Round · Q5 of 5",
    "question": "Fee ₹500 (6), ₹1,000 (10), ₹1,500 (4). Find mean fee.",
    "subPrompt": {
      "t": 2160.0,
      "text": "Sum products ÷ 20"
    },
    "hold": {
      "start": 2163.773,
      "end": 2178.773,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 2161.34,
        "text": "6@₹500  ·  10@₹1,000  ·  4@₹1,500",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2179.07,
    "kind": "calcSum",
    "heading": "Exam A5 · ₹950 per Account",
    "given": {
      "t": 2179.07,
      "text": "Total accounts = 6 + 10 + 4 = 20"
    },
    "steps": [
      {
        "t": 2180.5,
        "text": "6×500 = 3,000,  10×1,000 = 10,000,  4×1,500 = 6,000",
        "tone": "neutral"
      },
      {
        "t": 2189.0,
        "text": "Total = ₹19,000   →   19,000 ÷ 20 = ₹950",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 2181.18,
        "text": "3,000 + 10,000 + 6,000 = ₹19,000",
        "tone": "teal"
      },
      {
        "t": 2189.86,
        "text": "19,000 ÷ 20 = ₹950 mean fee",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 2195.77,
    "kind": "question",
    "heading": "Recall Check · Close Your Eyes",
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
    "heading": "Class Map · Four Sums & Four Warnings",
    "hubTitle": "Arithmetic Mean",
    "doneAt": 2228.5,
    "branches": [
      {
        "t": 2212.53,
        "label": "Simple & Grouped",
        "body": "Midpoint × f",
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
        "body": "− wrong + right",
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
    "heading": "At-Home Practice · Wrong Entry Repair",
    "cards": [
      {
        "t": 2246.27,
        "label": "15 Accounts",
        "big": "Mean = ₹20L",
        "sub": "₹45L misread as ₹15L",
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
