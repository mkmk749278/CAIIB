window.B11_CHAPTERS = window.B11_CHAPTERS || {};
window.B11_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Credit Risk Control & Monitoring",
    "cards": [
      {
        "t": 0.0,
        "label": "Last Class",
        "big": "Measured Risk",
        "sub": "Last class recap",
        "sub2": "Credit risk metrics",
        "sub2At": 1.46,
        "tone": "teal"
      },
      {
        "t": 3.2,
        "label": "Tonight's Focus",
        "big": "Branch Control",
        "sub": "Before & after sanction",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 10.16,
    "kind": "question",
    "heading": "Warm-Up · Altman Z-Score",
    "question": "Altman Z-Score from last class.",
    "question2": "Ratios: 0.05 · 0.10 · 0.05 · 0.50 · 0.90",
    "question2At": 13.54,
    "question3": "Multiply by weights & sum — total?",
    "question3At": 23.58,
    "subPrompt": {
      "t": 26.12,
      "text": "Weights: 1.2 · 1.4 · 3.3 · 0.6 · 1.0"
    },
    "options": [],
    "revealAt": 34.44,
    "answer": "Z = 1.565",
    "answerTone": "coral",
    "hold": {
      "start": 28.02,
      "end": 34.02,
      "dur": 6.0
    }
  },
  {
    "t0": 34.44,
    "kind": "calcSum",
    "heading": "Altman Z-Score · Solution",
    "steps": [
      {
        "t": 34.44,
        "text": "0.06 + 0.14 + 0.165 + 0.30 + 0.90",
        "tone": "teal"
      },
      {
        "t": 43.64,
        "text": "Total Z = 1.565",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 47.16,
        "text": "1.565 < 1.81 → Distress Zone",
        "tone": "coral",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 34.44,
      "presses": [
        {
          "t": 34.44,
          "k": "0"
        },
        {
          "t": 34.914,
          "k": "."
        },
        {
          "t": 35.388,
          "k": "0"
        },
        {
          "t": 35.862,
          "k": "6"
        },
        {
          "t": 36.336,
          "k": "+"
        },
        {
          "t": 36.81,
          "k": "0"
        },
        {
          "t": 37.283,
          "k": "."
        },
        {
          "t": 37.757,
          "k": "1"
        },
        {
          "t": 38.231,
          "k": "4"
        },
        {
          "t": 38.705,
          "k": "+"
        },
        {
          "t": 39.179,
          "k": "0"
        },
        {
          "t": 39.653,
          "k": "."
        },
        {
          "t": 40.127,
          "k": "1"
        },
        {
          "t": 40.601,
          "k": "6"
        },
        {
          "t": 41.075,
          "k": "5"
        },
        {
          "t": 41.549,
          "k": "+"
        },
        {
          "t": 42.023,
          "k": "0"
        },
        {
          "t": 42.497,
          "k": "."
        },
        {
          "t": 42.97,
          "k": "3"
        },
        {
          "t": 43.444,
          "k": "+"
        },
        {
          "t": 43.918,
          "k": "0"
        },
        {
          "t": 44.392,
          "k": "."
        },
        {
          "t": 44.866,
          "k": "9"
        },
        {
          "t": 45.34,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 54.78,
    "kind": "question",
    "heading": "Warm-Up · Bank Capital",
    "question": "Does bank capital cover Expected Loss or Unexpected Loss?",
    "options": [
      {
        "t": 58.32,
        "text": "Expected Loss",
        "correct": false
      },
      {
        "t": 59.76,
        "text": "Unexpected Loss",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 65.52,
    "answer": "Unexpected Loss (EL = pricing & provisions)",
    "answerTone": "teal",
    "hold": {
      "start": 61.25,
      "end": 65.25,
      "dur": 4.0
    }
  },
  {
    "t0": 70.92,
    "kind": "cards",
    "heading": "Tonight's Four Exam Pillars",
    "cards": [
      {
        "t": 70.92,
        "label": "Exam Favourites",
        "big": "SMA · LEF · LRM",
        "sub": "Daily branch rules",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 81.08,
        "label": "Four Layers",
        "big": "File → Audit",
        "sub": "Sanction · Stress · Book · LRM",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 91.4,
    "kind": "list",
    "heading": "Case File · ₹40 cr Loan (6 Months In)",
    "items": [
      {
        "t": 91.4,
        "label": "File Opened",
        "body": "₹40 cr loan · 6 months post-sanction",
        "tone": "teal"
      },
      {
        "t": 98.22,
        "label": "3 Warning Lights",
        "body": "4-mo old stock · Repeat TODs · Thin margin",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 108.02,
    "kind": "question",
    "heading": "Branch Decision · Before 90 Days",
    "question": "Borrower has not crossed 90 days overdue yet.",
    "question2": "Wait for 90-day NPA tag, or intervene early?",
    "question2At": 112.1,
    "options": [
      {
        "t": 112.66,
        "text": "Wait for 90d NPA",
        "correct": false
      },
      {
        "t": 115.82,
        "text": "Intervene Early",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 122.22,
    "answer": "Hold file — first lock pre-sanction controls",
    "answerTone": "gold",
    "hold": {
      "start": 117.88,
      "end": 121.88,
      "dur": 4.0
    }
  },
  {
    "t0": 129.08,
    "kind": "cards",
    "heading": "Layer 1 · Pre-Sanction Controls",
    "cards": [
      {
        "t": 129.08,
        "label": "Start Early",
        "big": "Transaction",
        "sub": "Before ₹1 leaves bank",
        "tone": "teal"
      },
      {
        "t": 134.76,
        "label": "RBI Mandate",
        "big": "2025 + 2002",
        "sub": "Updated 1 Oct 2026",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 147.5,
    "kind": "list",
    "heading": "Appraisal · Infra · Bureaus & LEI",
    "items": [
      {
        "t": 147.5,
        "label": "Independent",
        "body": "Never rely on borrower consultants",
        "tone": "coral"
      },
      {
        "t": 160.06,
        "label": "Infra Projects",
        "body": "Delay/cost tests · Genuine promoter equity",
        "tone": "gold"
      },
      {
        "t": 172.22,
        "label": "CIR & LEI",
        "body": "Bureau reports + 20-digit LEI",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 184.14,
    "kind": "question",
    "heading": "Quick Check · 20-Digit LEI Threshold",
    "question": "Non-individual LEI mandatory at what exposure?",
    "options": [
      {
        "t": 192.2,
        "text": "₹1 crore",
        "correct": false
      },
      {
        "t": 193.28,
        "text": "₹5 crore+",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 198.227,
    "answer": "₹5 crore & above",
    "answer2": "No LEI → No sanction, renewal, or hike",
    "answer2At": 199.74,
    "answerTone": "teal",
    "hold": {
      "start": 194.227,
      "end": 198.227,
      "dur": 4.0
    }
  },
  {
    "t0": 208.02,
    "kind": "list",
    "heading": "Loan Policy & Approval Grid",
    "items": [
      {
        "t": 208.02,
        "label": "Loan Policy",
        "body": "D/E · DSCR · Exposure & tenor caps",
        "tone": "teal"
      },
      {
        "t": 219.46,
        "label": "Deviations",
        "body": "Only if permitted & higher approval",
        "tone": "gold"
      },
      {
        "t": 227.72,
        "label": "Approval Grid",
        "body": "3–4+ officers · Escalates with size/risk",
        "body2": "Higher authority as size/risk rises",
        "body2At": 238.42,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 242.18,
    "kind": "cards",
    "heading": "CRMD on the Approval Grid",
    "cards": [
      {
        "t": 242.18,
        "label": "CRMD Officer",
        "big": "Zero Targets",
        "sub": "No volume · No profit targets",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 252.24,
        "label": "Voting Rule",
        "big": "Majority",
        "sub": "Dissent recorded in file",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 260.68,
    "kind": "trap",
    "heading": "Internal Rating Review Cycle",
    "myth": {
      "t": 260.68,
      "strikeAt": 268.68,
      "label": "Branch Myth",
      "body": "Update rating only at annual renewal"
    },
    "truth": {
      "t": 268.68,
      "label": "RBI Norm",
      "big": "Quarterly / Half-Yearly",
      "sub": "Delinked from loan renewal",
      "sub2": "Assign & approve segregated · RAROC",
      "sub2At": 280.88
    }
  },
  {
    "t0": 292.94,
    "kind": "list",
    "heading": "Risk-Based Pricing & Exam Decoy",
    "items": [
      {
        "t": 292.94,
        "label": "Inputs",
        "body": "EL · Return · Margin · Rating",
        "tone": "teal"
      },
      {
        "t": 304.86,
        "label": "Spread",
        "body": "B-rated pays more than A-rated",
        "tone": "gold"
      },
      {
        "t": 316.24,
        "label": "Decoy",
        "body": "Operating income ≠ pricing factor",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 326.84,
    "kind": "question",
    "heading": "Pre-Sanction Check 1 · Appraisal",
    "question": "Test yourself on 3 single-loan rules.",
    "question2": "1. Rely on borrower's outside consultant?",
    "question2At": 329.84,
    "options": [],
    "revealAt": 339.24,
    "answer": "No — appraisal must be independent",
    "answerTone": "coral",
    "hold": {
      "start": 334.94,
      "end": 338.94,
      "dur": 4.0
    }
  },
  {
    "t0": 341.6,
    "kind": "question",
    "heading": "Pre-Sanction Check 2 · LEI",
    "question": "2. Mandatory 20-digit LEI threshold (non-individual)?",
    "options": [],
    "revealAt": 352.86,
    "answer": "₹5 crore & above",
    "answerTone": "teal",
    "hold": {
      "start": 348.64,
      "end": 352.64,
      "dur": 4.0
    }
  },
  {
    "t0": 354.8,
    "kind": "question",
    "heading": "Pre-Sanction Check 3 · CRMD",
    "question": "3. Can CRMD on Approval Grid hold loan targets?",
    "options": [],
    "revealAt": 365.02,
    "answer": "No — zero volume & zero profit targets",
    "answerTone": "gold",
    "hold": {
      "start": 360.8,
      "end": 364.8,
      "dur": 4.0
    }
  },
  {
    "t0": 370.68,
    "kind": "cards",
    "heading": "Layer 1 Recap · Pre-Sanction",
    "cards": [
      {
        "t": 370.68,
        "label": "Appraisal & LEI",
        "big": "Indep · ₹5 cr",
        "sub": "No borrower consultants",
        "tone": "teal"
      },
      {
        "t": 379.64,
        "label": "Grid & Ratings",
        "big": "CRMD · Qtr/HY",
        "sub": "Delinked from renewal",
        "tone": "gold"
      }
    ]
  }
];
