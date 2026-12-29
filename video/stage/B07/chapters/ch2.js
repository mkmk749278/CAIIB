window.B07_CHAPTERS = window.B07_CHAPTERS || {};
window.B07_CHAPTERS[2] = [
  {
    "t0": 282.86,
    "kind": "cards",
    "heading": "Two Charges on Every HFT Bond",
    "cards": [
      {
        "t": 290.78,
        "label": "1 · Specific Risk",
        "big": "Issuer Risk",
        "sub": "Issuer trouble / credit quality",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 297.18,
        "label": "2 · General Risk",
        "big": "Rate Shift",
        "sub": "Economy-wide interest rates",
        "sub2": "Calculate both & add together",
        "sub2At": 303.48,
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 304.67,
      "end": 307.67,
      "dur": 3.0
    }
  },
  {
    "t0": 307.94,
    "kind": "list",
    "heading": "Specific Risk · Domestic Bonds",
    "items": [
      {
        "t": 315.76,
        "label": "Central / State Govt",
        "body": "0%",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 319.2,
        "label": "State-Gtd & AAA–BBB",
        "body": "One 3-step ladder by remaining life",
        "body2": "≤6m: 0.28% · 6m–2y: 1.13% · >2y: 1.80%",
        "body2At": 325.32,
        "body3": "Same 3 steps for AAA–BBB corps",
        "body3At": 336.92,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 347.58,
        "label": "Unrated Corporate",
        "body": "9.0%",
        "tone": "coral"
      },
      {
        "t": 344.26,
        "label": "BB & Below",
        "body": "13.5%",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 350.08,
    "kind": "list",
    "heading": "Foreign Sovereigns & Security Receipts",
    "items": [
      {
        "t": 354.54,
        "label": "Foreign Sov AAA–AA",
        "body": "0%",
        "tone": "teal"
      },
      {
        "t": 357.02,
        "label": "Foreign Sov A–BBB",
        "body": "0.28% / 1.13% / 1.80% (by life)",
        "tone": "gold"
      },
      {
        "t": 363.04,
        "label": "Foreign Sov BB–B",
        "body": "9.0% (<B or unrated: 13.5%)",
        "tone": "coral"
      },
      {
        "t": 369.98,
        "label": "Security Receipts",
        "body": "13.5% (ARC bad-loan paper)",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 379.14,
    "kind": "cards",
    "heading": "Calculator Drill · Specific Risk",
    "cards": [
      {
        "t": 384.76,
        "label": "State-Guaranteed Bond",
        "big": "₹50 cr · 3 yrs",
        "sub": "Remaining life: 3 years",
        "sub2": "What is the specific risk charge?",
        "sub2At": 388.98,
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 391.05,
      "end": 401.05,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 401.36,
    "kind": "calcSum",
    "heading": "Worked · Specific Risk Charge",
    "steps": [
      {
        "t": 401.36,
        "text": "3 yrs (> 2 yrs) → Rate = 1.80%",
        "tone": "teal"
      },
      {
        "t": 407.14,
        "text": "50 × 0.018 = ₹0.90 cr (₹90 lakh)",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 407.14,
      "presses": [
        {
          "t": 407.14,
          "k": "5"
        },
        {
          "t": 407.717,
          "k": "0"
        },
        {
          "t": 408.295,
          "k": "×"
        },
        {
          "t": 408.873,
          "k": "0"
        },
        {
          "t": 409.45,
          "k": "."
        },
        {
          "t": 410.027,
          "k": "0"
        },
        {
          "t": 410.605,
          "k": "1"
        },
        {
          "t": 411.183,
          "k": "8"
        },
        {
          "t": 411.76,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 413.72,
    "kind": "list",
    "heading": "Derivatives & Short-Selling",
    "items": [
      {
        "t": 418.52,
        "label": "0% Specific",
        "body": "IRS · FRA · FX fwd · IR fut",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 427.98,
        "label": "Exception",
        "body": "Specific-bond future",
        "tone": "coral"
      },
      {
        "t": 433.74,
        "label": "Short Rule",
        "body": "Derivatives & G-Secs only",
        "body2": "Most shorts come from these two",
        "body2At": 445.24,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 449.28,
    "kind": "question",
    "heading": "Quick Check · Unrated Corporate",
    "question": "Unrated corporate bond (HFT) — specific risk?",
    "options": [
      {
        "t": 451.36,
        "text": "1.80%",
        "correct": false
      },
      {
        "t": 451.36,
        "text": "9.0%",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 451.36,
        "text": "13.5%",
        "correct": false
      }
    ],
    "revealAt": 459.62,
    "answer": "9% for unrated corporate bonds",
    "answerTone": "gold",
    "hold": {
      "start": 455.24,
      "end": 459.24,
      "dur": 4.0
    }
  },
  {
    "t0": 460.88,
    "kind": "question",
    "heading": "Quick Check · Central Govt Bond",
    "question": "Central Government bond — specific risk?",
    "options": [
      {
        "t": 460.88,
        "text": "0%",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 460.88,
        "text": "0.28%",
        "correct": false
      }
    ],
    "revealAt": 466.36,
    "answer": "0% — sovereign issuer not in doubt",
    "answer2": "Govt 0% · Good 3 steps · Unrated 9% · Weak/SR 13.5%",
    "answer2At": 470.24,
    "answerTone": "teal",
    "hold": {
      "start": 462.09,
      "end": 466.09,
      "dur": 4.0
    }
  },
  {
    "t0": 480.04,
    "kind": "cards",
    "heading": "Specific Risk Summary",
    "cards": [
      {
        "t": 480.04,
        "label": "Issuer Risk Ladder",
        "big": "0 · 3-Step · 9 · 13.5%",
        "sub": "Govt · Good · Unrated · Weak & SR",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 481.7,
      "end": 482.7,
      "dur": 1.0
    }
  }
];
