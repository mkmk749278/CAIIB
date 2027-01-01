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
      "dur": 5.0,
      "end": 2031.023,
      "pauseSign": true
    }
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
      "dur": 7.0,
      "end": 2058.113,
      "pauseSign": true
    }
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
    ]
  },
  {
    "t0": 2067.78,
    "kind": "question",
    "heading": "Recap · Six Tools Today",
    "question": "How many of today's 6 tools can you recall?",
    "hold": {
      "start": 2071.163,
      "dur": 14.0,
      "end": 2085.163,
      "pauseSign": true
    }
  },
  {
    "t0": 2085.48,
    "kind": "mindMap",
    "heading": "Class Map · Spread & Consistency",
    "hubTitle": "SD & CV",
    "doneAt": 2110.0,
    "branches": [
      {
        "t": 2085.48,
        "label": "1–2. SD Formulas",
        "body": "Pop ÷N, Sample ÷n−1, Grouped f·d²",
        "tone": "gold"
      },
      {
        "t": 2096.5,
        "label": "3. Shift & Scale",
        "body": "+b unchanged; ×k scales SD by |k|",
        "tone": "teal"
      },
      {
        "t": 2102.0,
        "label": "4–5. Combined & SE",
        "body": "Within + between; SE = SD ÷ √n",
        "tone": "gold"
      },
      {
        "t": 2108.5,
        "label": "6. CV Contest",
        "body": "(SD ÷ Mean) × 100 · Lower wins",
        "tone": "teal"
      }
    ]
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
        "t": 2123.0,
        "label": "Fund 2",
        "big": "CV 25%, x̄ 16%",
        "sub": "Find SD of Fund 2",
        "tone": "teal",
        "highlight": true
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
    "t0": 2140.0,
    "kind": "safeEnd",
    "title": "Same Mean, Same SD",
    "body": "One leans to jumbo defaults",
    "tone": "teal"
  },
  {
    "t0": 2149.0,
    "kind": "safeEnd",
    "title": "Next Class · Skewness",
    "body": "Measuring the shape of spread",
    "tone": "gold"
  },
  {
    "t0": 2158.2,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 2162.0,
    "tone": "gold"
  }
];
