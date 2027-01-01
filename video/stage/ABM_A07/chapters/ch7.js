window.ABM_A07_CHAPTERS = window.ABM_A07_CHAPTERS || {};
window.ABM_A07_CHAPTERS[7] = [
  {
    "t0": 2009.28,
    "kind": "question",
    "heading": "No-Calculator Q1 · Identical Balances",
    "question": "4 daily balances: ₹40L, ₹40L, ₹40L, ₹40L",
    "subPrompt": {
      "t": 2018.5,
      "text": "State Variance & Standard Deviation"
    },
    "hold": {
      "start": 2026.023,
      "dur": 5,
      "end": 2031.023,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 2020.65,
        "text": "No calculator: state variance & SD",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 2031.3,
    "kind": "cards",
    "heading": "Q1 Answer · Zero Spread",
    "cards": [
      {
        "t": 2031.3,
        "label": "Variance & SD",
        "big": "Both = 0",
        "sub": "Every value equals mean ₹40L",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 2041.34,
    "kind": "question",
    "heading": "No-Calculator Q2 · Zero Mean",
    "question": "Profits & losses average to Mean = 0",
    "subPrompt": {
      "t": 2046.5,
      "text": "Why is Coefficient of Variation undefined?"
    },
    "hold": {
      "start": 2051.113,
      "dur": 7,
      "end": 2058.113,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 2048.55,
        "text": "Why is CV undefined here?",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 2058.32,
    "kind": "cards",
    "heading": "Q2 Answer · Division by Zero",
    "cards": [
      {
        "t": 2058.32,
        "label": "Mean = 0",
        "big": "CV Undefined",
        "sub": "Use raw SD in rupees instead",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 2063.2,
        "text": "Zero mean: report raw SD",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2067.78,
    "kind": "question",
    "heading": "Recap · Six Tools Today",
    "question": "How many of today's 6 tools can you recall?",
    "hold": {
      "start": 2071.163,
      "dur": 14,
      "end": 2085.163,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 2069.25,
        "text": "Recall all six tools now",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 2085.48,
    "kind": "mindMap",
    "heading": "Class Map · Spread & Consistency",
    "hubTitle": "SD · CV",
    "doneAt": 2111.8,
    "branches": [
      {
        "t": 2086.2,
        "label": "1. SD",
        "body": "One value at a time",
        "tone": "gold",
        "stages": [
          {
            "t": 2089.2,
            "body": "Population ÷ N"
          },
          {
            "t": 2091.3,
            "body": "÷N; sample ÷(n−1)"
          }
        ]
      },
      {
        "t": 2100.8,
        "label": "3. Scale",
        "body": "Shift: same SD",
        "tone": "teal",
        "stages": [
          {
            "t": 2102.3,
            "body": "+b same; × |k|"
          }
        ]
      },
      {
        "t": 2103.9,
        "label": "4–5. Combined, SE",
        "body": "Within + between",
        "tone": "gold",
        "stages": [
          {
            "t": 2107.6,
            "body": "Within + between; SD ÷ √n"
          }
        ]
      },
      {
        "t": 2110.8,
        "label": "6. CV",
        "body": "SD ÷ x̄ × 100",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 2096.7,
        "text": "Grouped: weight by f",
        "tone": "gold"
      }
    ],
    "center": "SD · CV"
  },
  {
    "t0": 2114.08,
    "kind": "cards",
    "heading": "At-Home Practice · Turn CV Round",
    "cards": [
      {
        "t": 2114.08,
        "label": "Fund 1",
        "big": "CV 25%, x̄ 12%",
        "sub": "Find SD of Fund 1",
        "tone": "gold"
      },
      {
        "t": 2123,
        "label": "Fund 2",
        "big": "CV 25%, x̄ 16%",
        "sub": "Find SD of Fund 2",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 2127.6,
        "text": "Compute SD of each fund",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2132.32,
    "kind": "safeEnd",
    "title": "Contest Settled",
    "body": "Kanpur wins: 10% CV beats 15%",
    "tone": "gold"
  },
  {
    "t0": 2140,
    "kind": "safeEnd",
    "title": "Same Mean, Same SD",
    "body": "One leans to jumbo defaults",
    "tone": "teal"
  },
  {
    "t0": 2149,
    "kind": "safeEnd",
    "title": "Next Class · Skewness",
    "body": "Measuring the shape of spread",
    "tone": "gold",
    "body2": "Next up: Skewness & Kurtosis",
    "body2At": 2155.35
  },
  {
    "t0": 2158.2,
    "kind": "safeEnd",
    "title": "Golden Rule · CV",
    "body": "Always read spread alongside mean",
    "tone": "teal"
  },
  {
    "t0": 2163,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 2164.5,
    "tone": "gold"
  }
];
