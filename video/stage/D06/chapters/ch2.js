window.D06_CHAPTERS = window.D06_CHAPTERS || {};
window.D06_CHAPTERS[2] = [
  {
    "t0": 123.3,
    "kind": "cards",
    "heading": "Two Views of Rate Risk",
    "cards": [
      {
        "t": 128.6,
        "label": "Earnings View",
        "body": "Repricing gap → This year's NII",
        "tone": "teal"
      },
      {
        "t": 130.74,
        "label": "Economic Value View",
        "body": "What the bank is worth today",
        "body2": "Tool: Duration Gap Analysis (DGA)",
        "body2At": 138.06,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 139.3,
    "kind": "list",
    "heading": "RBI Scope · Both Methods Required",
    "items": [
      {
        "t": 141.86,
        "text": "Whole balance sheet (abroad included)",
        "tone": "teal"
      },
      {
        "t": 149.72,
        "text": "Currency ≥ 5% of book: separate run",
        "tone": "gold"
      },
      {
        "t": 155.88,
        "text": "MVE sensitivity?",
        "text2": "→ Duration gap analysis",
        "text2At": 162.22,
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 165.44,
      "text": "Exam swaps the two methods",
      "text2": "NII = Repricing gap · MVE = Duration gap",
      "text2At": 167.04,
      "tone": "coral"
    }
  },
  {
    "t0": 175.32,
    "kind": "cards",
    "heading": "Modified Duration · The Measuring Stick",
    "cards": [
      {
        "t": 176.98,
        "label": "Meaning",
        "body": "% value change per 1% (100 bps)",
        "body2": "MD 4 → ~4% drop if rates rise 1%",
        "body2At": 186.38,
        "tone": "gold"
      },
      {
        "t": 194.7,
        "label": "Formula",
        "body": "Macaulay Duration ÷ (1 + y)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 202.14,
    "kind": "cards",
    "heading": "Putting the Bank on the See-Saw",
    "cards": [
      {
        "t": 209.0,
        "label": "Left · Assets",
        "body": "Modified duration of assets (MDA)",
        "tone": "teal"
      },
      {
        "t": 215.22,
        "label": "Right · Liabilities",
        "body": "Modified duration of liabilities (MDL)",
        "body2": "Off-BS swaps join their side",
        "body2At": 220.62,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 227.86,
    "kind": "question",
    "heading": "The Liability Weight",
    "question": "Is duration gap simply MDA − MDL?",
    "questionAt": 229.46,
    "revealAt": 235.5,
    "answer": "Not quite",
    "answer2": "Liabilities < Assets → weight by RSL / RSA",
    "answer2At": 237.8,
    "hold": {
      "start": 232.29,
      "end": 235.29,
      "dur": 3.0
    }
  },
  {
    "t0": 243.46,
    "kind": "cards",
    "heading": "Modified Duration Gap (MDG)",
    "cards": [
      {
        "t": 243.46,
        "label": "Liability Weight",
        "body": "Weight MDL by RSL ÷ RSA",
        "tone": "teal"
      },
      {
        "t": 247.12,
        "label": "Formula",
        "body": "DG = MDA − (RSL / RSA) × MDL",
        "body2": "RBI calls it Modified Duration Gap (MDG)",
        "body2At": 256.24,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 257.82,
    "kind": "calcSum",
    "heading": "South Bank · Duration Gap",
    "given": {
      "t": 259.6,
      "text": "RSA ₹10,000 (3.20y) · RSL ₹9,000 (1.50y)"
    },
    "steps": [
      {
        "t": 269.36,
        "text": "9,000 / 10,000 = 0.90",
        "text2": "0.90 × 1.50 = 1.35",
        "text2At": 273.42,
        "tone": "teal"
      },
      {
        "t": 280.242,
        "text": "3.20 − 1.35 = 1.85 years",
        "text2": "South Bank DG = 1.85 years",
        "text2At": 282.5,
        "tone": "gold"
      },
      {
        "t": 284.74,
        "text": "Skip weight → 1.70",
        "text2": "1.70 is always a distractor option!",
        "text2At": 287.98,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 291.52,
    "kind": "calcSum",
    "heading": "Total Assets & Liabilities Variant",
    "given": {
      "t": 292.86,
      "text": "Weight = Total Liab / Total Assets",
      "text2": "TA ₹1,500 (2.0y) · TL ₹1,350 (1.5y)",
      "text2At": 296.5
    },
    "steps": [
      {
        "t": 301.66,
        "text": "TA ₹1,500 (2.0y) · TL ₹1,350 (1.5y)",
        "text2": "1,350 / 1,500 = 0.90",
        "text2At": 310.58,
        "text3": "0.90 × 1.5 = 1.35",
        "text3At": 313.06,
        "tone": "teal"
      },
      {
        "t": 318.937,
        "text": "DG = 2.00 − 1.35 = 0.65 years",
        "tone": "gold"
      },
      {
        "t": 324.5,
        "text": "Exam key: use TL / TA when printed",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 335.18,
    "kind": "calcSum",
    "heading": "Your Turn · Duration Gap",
    "given": {
      "t": 337.24,
      "text": "RSA ₹8,000 (2.80y) · RSL ₹7,200 (1.20y)"
    },
    "prompt": {
      "t": 346.6,
      "until": 362.44,
      "text": "DG = 2.80 − (7,200 / 8,000) × 1.20 = ?"
    },
    "steps": [
      {
        "t": 362.94,
        "text": "DG = 1.72 years",
        "tone": "gold"
      },
      {
        "t": 366.96,
        "text": "0.90 × 1.20 = 1.08 → 2.80 − 1.08 = 1.72",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 347.19,
      "end": 362.19,
      "dur": 15.0,
      "pauseSign": true
    }
  }
];
