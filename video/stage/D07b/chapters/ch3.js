window.D07b_CHAPTERS = window.D07b_CHAPTERS || {};
window.D07b_CHAPTERS[3] = [
  {
    "t0": 395.2,
    "kind": "cards",
    "heading": "FX Desk · Risk Capital",
    "cards": [
      {
        "t": 395.2,
        "label": "Capital",
        "big": "₹27.96 cr Capital",
        "sub": "200 × 6% × 2.33 (12 × 2.33)",
        "tone": "coral"
      },
      {
        "t": 399.16,
        "label": "Factor",
        "big": "z Multiplier",
        "sub": "Converts σ to tail risk",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 404.16,
    "kind": "cards",
    "heading": "FX Desk · RAPM Result",
    "cards": [
      {
        "t": 404.16,
        "label": "Divide",
        "big": "6 ÷ 27.96 = 21.46%",
        "sub": "FX desk RAPM",
        "tone": "teal"
      },
      {
        "t": 407.3,
        "label": "Percent",
        "big": "× 100 = %",
        "sub": "Comparable across desks",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 411.02,
    "kind": "cards",
    "heading": "Your Turn · Bond Desk",
    "cards": [
      {
        "t": 411.02,
        "label": "Bond Desk",
        "big": "₹150 cr Position",
        "sub": "12% volatility · 99%",
        "tone": "gold"
      },
      {
        "t": 417.66,
        "label": "Profit",
        "big": "₹6 cr Profit",
        "sub": "Same headline rupee gain",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 423.38,
    "kind": "question",
    "heading": "Bond Desk · Pause & Compute",
    "question": "Compute Bond Desk RAPM",
    "hold": {
      "start": 425.1,
      "end": 440.1,
      "dur": 15.0
    },
    "subPrompt": {
      "t": 424.8,
      "text": "150 cr, 12% volatility, z 2.33, profit 6 cr"
    }
  },
  {
    "t0": 440.32,
    "kind": "cards",
    "heading": "Bond Desk · Answer",
    "cards": [
      {
        "t": 440.32,
        "label": "Capital",
        "big": "₹41.94 cr Capital",
        "sub": "150 × 12% × 2.33 (18 × 2.33)",
        "tone": "coral"
      },
      {
        "t": 445.42,
        "label": "Result",
        "big": "6 ÷ 41.94 = 14.31%",
        "sub": "Lower than FX (21.46%)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 450.5,
    "kind": "cards",
    "heading": "Trap · Skipping z-Factor",
    "cards": [
      {
        "t": 450.5,
        "label": "Error",
        "big": "Without z: 33.33%",
        "sub": "Overstates desk return",
        "tone": "teal"
      },
      {
        "t": 453.86,
        "label": "Impact",
        "big": "Wrong Winner",
        "sub": "Always apply z-score",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 457.7,
    "kind": "cards",
    "heading": "Same Profit · Different Rank",
    "cards": [
      {
        "t": 457.7,
        "label": "Takeaway",
        "big": "Less Risk Wins",
        "sub": "Higher RAPM on lower VaR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 463.26,
    "kind": "question",
    "heading": "Quick Check · Risk Doubles",
    "question": "Risk capital doubles. What happens to RAPM?",
    "hold": {
      "start": 470.66,
      "end": 473.66,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 465.76,
      "text": "Pause & compute"
    },
    "foots": [
      {
        "t": 468.93,
        "text": "Impact on desk RAPM?",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 474.08,
    "kind": "cards",
    "heading": "Answer · RAPM Halves",
    "cards": [
      {
        "t": 474.08,
        "label": "Rule",
        "big": "2× Capital → ½ RAPM",
        "sub": "Inverse relationship",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 477.1,
    "kind": "cards",
    "heading": "RAROC vs EVA Units",
    "cards": [
      {
        "t": 477.1,
        "label": "RAROC",
        "big": "Percentage (%)",
        "sub": "Return rate metric",
        "tone": "gold"
      },
      {
        "t": 482.34,
        "label": "EVA",
        "big": "Rupees (₹)",
        "sub": "Absolute value added",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 487.62,
    "kind": "cards",
    "heading": "EVA Formula",
    "cards": [
      {
        "t": 487.62,
        "label": "Formula",
        "big": "PAT − Capital Cost",
        "sub": "Economic profit in ₹",
        "tone": "coral"
      },
      {
        "t": 492.14,
        "label": "Example",
        "big": "₹60 cr Profit",
        "sub": "Less capital charge",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 495.76,
    "kind": "cards",
    "heading": "EVA Numerical Result",
    "cards": [
      {
        "t": 495.76,
        "label": "Result",
        "big": "60 − Charge = EVA",
        "sub": "Positive adds value",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 500.16,
    "kind": "cards",
    "heading": "Exam Note · Short EVA Sums",
    "cards": [
      {
        "t": 500.16,
        "label": "Pattern",
        "big": "Direct 2-Step Sum",
        "sub": "Very common in BFM",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 502.8,
    "kind": "cards",
    "heading": "Cost of Capital Refresh",
    "cards": [
      {
        "t": 502.8,
        "label": "Next",
        "big": "CAPM & WACC",
        "sub": "CAPM & WACC basics",
        "tone": "gold"
      },
      {
        "t": 506.7,
        "label": "Two Parts",
        "big": "Equity + Debt",
        "sub": "Weighted after tax",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 508.05,
        "text": "1. Cost of Equity (Ke)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 513.62,
    "kind": "cards",
    "heading": "CAPM · Cost of Equity",
    "cards": [
      {
        "t": 513.62,
        "label": "Formula",
        "big": "Ke = Rf + β(Rm − Rf)",
        "sub": "Beta measures market swing",
        "tone": "coral"
      },
      {
        "t": 518.22,
        "label": "Beta",
        "big": "Stock Sensitivity",
        "sub": "Higher β = higher Ke",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 523.6,
    "kind": "cards",
    "heading": "RBI Rate Direction Link",
    "cards": [
      {
        "t": 523.6,
        "label": "Context",
        "big": "RBI Names CAPM",
        "sub": "Way to set cost of equity",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 529.68,
    "kind": "cards",
    "heading": "WACC Formula",
    "cards": [
      {
        "t": 529.68,
        "label": "Formula",
        "big": "We·Ke + Wd·Kd(1−t)",
        "sub": "Blended capital cost",
        "tone": "gold"
      },
      {
        "t": 535.68,
        "label": "Debt",
        "big": "After-Tax Cost",
        "sub": "Interest is tax-deductible",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 541.36,
    "kind": "cards",
    "heading": "WACC Example · Inputs",
    "cards": [
      {
        "t": 541.36,
        "label": "Balance Sheet",
        "big": "₹1,000 cr Total",
        "sub": "Equity + debt mix",
        "tone": "coral"
      },
      {
        "t": 544.64,
        "label": "Rf",
        "big": "7% Risk-Free",
        "sub": "Base government yield",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 548.69,
    "kind": "cards",
    "heading": "WACC Example · Ke",
    "cards": [
      {
        "t": 548.69,
        "label": "Risk Prem",
        "big": "13% − 7% = 6%",
        "sub": "Market risk premium",
        "tone": "teal"
      },
      {
        "t": 553.57,
        "label": "Ke",
        "big": "7 + (1.25 × 6) = 14.5%",
        "sub": "6 × 1.25 = 7.5 + 7",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 558.12,
    "kind": "cards",
    "heading": "WACC · Equity Weight",
    "cards": [
      {
        "t": 558.12,
        "label": "Equity",
        "big": "40% Weight",
        "sub": "0.40 × Ke",
        "tone": "gold"
      },
      {
        "t": 565.78,
        "label": "Calc",
        "big": "0.40 × Ke",
        "sub": "Equity contribution",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 568.08,
    "kind": "cards",
    "heading": "WACC · After-Tax Debt",
    "cards": [
      {
        "t": 568.08,
        "label": "Debt Cost",
        "big": "6% After Tax",
        "sub": "Pre-tax × (1 − t)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 569.98,
    "kind": "cards",
    "heading": "WACC · Weighted Parts",
    "cards": [
      {
        "t": 569.98,
        "label": "Equity Part",
        "big": "0.40 × Ke",
        "sub": "First component",
        "tone": "coral"
      },
      {
        "t": 573.9,
        "label": "Debt Part",
        "big": "8 × 0.75 = 6% Debt",
        "sub": "0.6 × 6 = 3.6%",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 577.36,
    "kind": "cards",
    "heading": "WACC Result · 9.4%",
    "cards": [
      {
        "t": 577.36,
        "label": "Sum",
        "big": "5.8% + 3.6% = 9.4%",
        "sub": "0.4 × 14.5 = 5.8%",
        "tone": "coral"
      },
      {
        "t": 579.44,
        "label": "WACC",
        "big": "9.4%",
        "sub": "Bank's blended hurdle",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 581.04,
    "kind": "cards",
    "heading": "Your Turn · Compute EVA",
    "cards": [
      {
        "t": 581.04,
        "label": "Inputs",
        "big": "Op Profit − Tax",
        "sub": "Use WACC = 9.4%",
        "tone": "teal"
      },
      {
        "t": 586.42,
        "label": "Capital",
        "big": "₹1,000 cr Base",
        "sub": "Find rupee EVA",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 590.84,
    "kind": "question",
    "heading": "EVA Sum · Pause & Compute",
    "question": "Compute EVA on ₹1,000 cr capital",
    "hold": {
      "start": 592.09,
      "end": 607.09,
      "dur": 15.0
    },
    "subPrompt": {
      "t": 591.79,
      "text": "Work it out"
    }
  }
];
