window.ABM_C23_CHAPTERS = window.ABM_C23_CHAPTERS || {};
window.ABM_C23_CHAPTERS[2] = [
  {
    "t0": 146.32,
    "kind": "cards",
    "heading": "Internal Rating Sheet · Four Risk Areas",
    "cards": [
      {
        "t": 174.34,
        "label": "1. Financial Risk",
        "body": "Debt, DSCR, int. cover, profit",
        "tone": "gold",
        "highlightAt": 174.34
      },
      {
        "t": 186.54,
        "label": "2. Business Risk",
        "body": "Demand, rivals, buyer spread",
        "tone": "teal"
      },
      {
        "t": 196.34,
        "label": "3. Management Risk",
        "body": "Honesty, skill, succession",
        "tone": "gold"
      },
      {
        "t": 207.42,
        "label": "4. Facility Risk",
        "body": "Security & guarantees on loan",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 156.52,
      "text": "Small firms like Sarang Pumps (₹20 Cr) have no external rating",
      "text2": "Financial risk usually carries the highest weight",
      "text2At": 182.0,
      "tone": "gold"
    }
  },
  {
    "t0": 214.28,
    "kind": "calcSum",
    "heading": "Worked Example · Sarang Pumps Score",
    "steps": [
      {
        "t": 218.68,
        "text": "Weights: Fin 45% · Bus 25% · Mgmt 20% · Fac 10%",
        "tone": "gold"
      },
      {
        "t": 237.14,
        "text": "Financial: 80 × 0.45 = 36",
        "tone": "teal"
      },
      {
        "t": 243.03,
        "text": "Business: 70 × 0.25 = 17.5 (sum 53.5)",
        "tone": "gold"
      },
      {
        "t": 250.54,
        "text": "Management: 60 × 0.20 = 12 (sum 65.5)",
        "tone": "teal"
      },
      {
        "t": 255.56,
        "text": "Facility: 90 × 0.10 = 9 → Total = 74.5 / 100",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 262.94,
    "kind": "question",
    "heading": "Your Turn · Weighted Rating Score",
    "question": "Fin: 70 (50%) · Bus: 60 (30%) · Mgmt: 80 (20%)",
    "question2": "What is the weighted score?",
    "question2At": 273.0,
    "revealAt": 306.1,
    "answer": "69 (35 + 18 + 16)",
    "answerTone": "teal",
    "hold": {
      "start": 275.76,
      "end": 305.76,
      "dur": 30.0
    }
  },
  {
    "t0": 311.56,
    "kind": "cards",
    "heading": "Exam Trap · Interest Rate Is Never an Input",
    "cards": [
      {
        "t": 324.0,
        "label": "Step 1 · Measure Risk",
        "big": "Rating First",
        "sub": "Uses financial & business ratios",
        "tone": "teal",
        "highlightAt": 324.0
      },
      {
        "t": 327.0,
        "label": "Step 2 · Set Rate",
        "big": "Rate Follows",
        "sub": "Priced from the rating outcome",
        "tone": "coral",
        "highlightAt": 327.0
      }
    ],
    "foot": {
      "t": 319.76,
      "text": "Interest rate is NEVER an input — it would create a circular loop",
      "tone": "gold"
    }
  },
  {
    "t0": 334.08,
    "kind": "cards",
    "heading": "Altman's Z-Score · Corporate Distress Model",
    "cards": [
      {
        "t": 347.5,
        "label": "Distress Zone",
        "big": "< 1.81",
        "sub": "High warning of failure",
        "tone": "coral"
      },
      {
        "t": 353.5,
        "label": "Grey Zone",
        "big": "1.81 – 2.99",
        "sub": "Caution / watch closely",
        "tone": "gold"
      },
      {
        "t": 350.5,
        "label": "Safe Zone",
        "big": "> 2.99",
        "sub": "Financially sound zone",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 356.82,
      "text": "Weights: WC/TA 1.2 · RE/TA 1.4 · EBIT/TA 3.3 · MVE/L 0.6 · S/TA 1.0",
      "tone": "gold"
    }
  },
  {
    "t0": 380.86,
    "kind": "question",
    "heading": "Your Turn · Altman's Z-Score",
    "question": "Ratios: 0.2, 0.1, 0.1, 0.5, 1.0 (weights 1.2, 1.4, 3.3, 0.6, 1.0)",
    "question2": "Calculate Z-score and identify the zone",
    "question2At": 389.0,
    "revealAt": 423.82,
    "answer": "2.01 — Grey Zone",
    "answer2": "0.24 + 0.14 + 0.33 + 0.30 + 1.00 = 2.01",
    "answer2At": 424.5,
    "answerTone": "gold",
    "hold": {
      "start": 393.48,
      "end": 423.48,
      "dur": 30.0
    }
  },
  {
    "t0": 434.26,
    "kind": "list",
    "heading": "CAMELS · Supervisor Rating of a Bank",
    "items": [
      {
        "t": 442.0,
        "text": "C — Capital Adequacy · A — Asset Quality",
        "tone": "gold"
      },
      {
        "t": 445.0,
        "text": "M — Management · E — Earnings · L — Liquidity",
        "tone": "teal"
      },
      {
        "t": 447.5,
        "text": "S — Systems & Controls (India)",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 436.0,
      "text": "CAMELS rates the bank itself, NOT its borrowers",
      "tone": "gold"
    }
  },
  {
    "t0": 451.04,
    "kind": "cards",
    "heading": "Two-Dimensional Rating · Obligor vs Facility",
    "cards": [
      {
        "t": 481.46,
        "label": "Obligor Rating",
        "big": "Borrower (PD)",
        "sub": "Probability of Default",
        "tone": "gold",
        "highlightAt": 481.46
      },
      {
        "t": 488.18,
        "label": "Facility Rating",
        "big": "Loan (LGD)",
        "sub": "Loss Given Default (security)",
        "tone": "teal",
        "highlightAt": 488.18
      }
    ],
    "foot": {
      "t": 497.28,
      "text": "1 borrower = 1 Obligor Rating · Different loans = different Facility Ratings",
      "tone": "gold"
    }
  },
  {
    "t0": 510.48,
    "kind": "question",
    "heading": "Quick Check · Falling Sales + House Mortgage",
    "question": "Dealer's sales fall fast, so he mortgages his house too",
    "question2": "What happens to Obligor & Facility ratings?",
    "question2At": 515.5,
    "revealAt": 528.82,
    "answer": "Obligor ↓ (higher PD) · Facility ↑ (lower LGD)",
    "answerTone": "teal",
    "hold": {
      "start": 518.55,
      "end": 528.55,
      "dur": 10.0
    }
  }
];
