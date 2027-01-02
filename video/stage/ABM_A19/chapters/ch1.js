window.ABM_A19_CHAPTERS = window.ABM_A19_CHAPTERS || {};
window.ABM_A19_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Linear Regression · Recap",
    "cards": [
      {
        "t": 0.5,
        "label": "Homework Check",
        "body": "r = −0.70 → r² = +0.49",
        "body2At": 10.5,
        "body2": "49% explained · 51% not",
        "tone": "teal"
      },
      {
        "t": 20.06,
        "label": "Today's Goal",
        "body": "Turn two columns into a forecast",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 29.38,
    "kind": "cards",
    "heading": "The Forecast Problem",
    "cards": [
      {
        "t": 29.38,
        "label": "Observed (5 Months)",
        "body": "Spend X: ₹2L → ₹10L",
        "body2At": 41.19,
        "body2": "Deposits Y: ₹10 cr → ₹28 cr",
        "tone": "teal"
      },
      {
        "t": 53,
        "label": "Budget Question",
        "body": "If X = ₹12L → Expected Y?",
        "tone": "gold"
      },
      {
        "t": 64.26,
        "label": "Roadmap",
        "body": "Two lines · r · Error band",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 74.24,
    "kind": "cards",
    "heading": "Regression Line of Y on X",
    "cards": [
      {
        "t": 74.24,
        "label": "Equation",
        "body": "Ŷ = a + bᵧₓ · X",
        "body2At": 85,
        "body2": "X = driver · Y = outcome",
        "tone": "gold"
      },
      {
        "t": 95,
        "label": "Intercept (a)",
        "body": "Value of Y when X = 0",
        "tone": "teal",
        "body2At": 101.5,
        "body2": "Key exam step"
      },
      {
        "t": 108,
        "label": "Slope (bᵧₓ)",
        "body": "Change in Y per +1 unit of X",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 118.78,
    "kind": "cards",
    "heading": "Ordinary Least Squares (OLS)",
    "cards": [
      {
        "t": 118.78,
        "label": "OLS Rule",
        "body": "Minimise Σ(Y − Ŷ)²",
        "body2At": 127,
        "body2": "Smallest squared vertical errors",
        "tone": "gold"
      },
      {
        "t": 133,
        "label": "Why Square?",
        "body": "+ and − misses would cancel",
        "tone": "coral",
        "body2At": 139.3,
        "body2": "Key exam step"
      }
    ]
  },
  {
    "t0": 145.6,
    "kind": "cards",
    "heading": "Finding bᵧₓ & Intercept",
    "cards": [
      {
        "t": 145.6,
        "label": "Golden Rule",
        "body": "Predict Y → X sits at bottom",
        "tone": "gold",
        "body2At": 152.54,
        "body2": "Key exam step"
      },
      {
        "t": 159.48,
        "label": "Way 1 · Deviations",
        "body": "bᵧₓ = Σ(x·y) / Σx²",
        "tone": "teal",
        "body2At": 167.76,
        "body2": "Key exam step"
      },
      {
        "t": 176.04,
        "label": "Intercept",
        "body": "a = Ȳ − bᵧₓ · X̄",
        "body2At": 184,
        "body2": "Line passes through (X̄, Ȳ)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 193.36,
    "kind": "cards",
    "heading": "Worked Example · Y on X",
    "cards": [
      {
        "t": 193.36,
        "label": "Inputs",
        "body": "X̄ = 6 · Ȳ = 18",
        "body2At": 203,
        "body2": "Σx² = 40 · Σxy = 88",
        "tone": "teal"
      },
      {
        "t": 210.66,
        "label": "Slope bᵧₓ",
        "body": "88 / 40 = 2.20",
        "body2At": 222.4,
        "body2": "+₹2.20 cr per +₹1L spend",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 232.04,
    "kind": "cards",
    "heading": "Intercept & Forecast",
    "cards": [
      {
        "t": 232.04,
        "label": "Intercept a",
        "body": "18 − 2.20(6) = 4.80",
        "body2At": 243.89,
        "body2": "Ŷ = 4.80 + 2.20X",
        "tone": "teal"
      },
      {
        "t": 255.74,
        "label": "Forecast (X = 12)",
        "body": "4.80 + 2.20(12) = ₹31.20 cr",
        "body2At": 265.74,
        "body2": "Grounded budget estimate",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 272.82,
    "kind": "cards",
    "heading": "Intercept & Forecast",
    "cards": [
      {
        "t": 272.82,
        "label": "Forecast (X = 12)",
        "body": "Grounded budget estimate",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 279.9,
    "kind": "question",
    "heading": "Quick Check · Units",
    "question": "X in ₹ lakh · Y in ₹ crore",
    "question2At": 284.5,
    "question2": "Allowed in one regression line?",
    "answer": "Yes — units need not match",
    "tone": "teal",
    "aCues": [
      {
        "t": 300,
        "text": "Slope = ΔY per 1 unit of X"
      }
    ],
    "revealAt": 293.32,
    "hold": {
      "start": 288,
      "dur": 5.2,
      "end": 293.2
    }
  },
  {
    "t0": 306.54,
    "kind": "cards",
    "heading": "Way 2 · Covariance & SD",
    "cards": [
      {
        "t": 306.54,
        "label": "Inputs",
        "body": "Cov = 108 · σₓ = 6",
        "body2At": 318.19,
        "body2": "X̄ = 10 · Ȳ = 45 · X = 14",
        "tone": "teal"
      },
      {
        "t": 329.84,
        "label": "Formula",
        "body": "bᵧₓ = Cov(X,Y) / σₓ²",
        "body2At": 339,
        "body2": "Square σₓ to get variance!",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 348.22,
    "kind": "question",
    "heading": "Your Turn · Fee Income",
    "question": "Cov = 108 · σₓ = 6 · X̄ = 10 · Ȳ = 45",
    "question2At": 357.15,
    "question2": "Build Y on X & forecast at X = 14",
    "question3At": 366.07,
    "question3": "Pause to calculate",
    "tone": "gold",
    "hold": {
      "start": 360,
      "dur": 30.34,
      "end": 390.34
    }
  },
  {
    "t0": 375.27,
    "kind": "question",
    "heading": "Your Turn · Fee Income",
    "question": "Cov = 108 · σₓ = 6 · X̄ = 10 · Ȳ = 45",
    "question2": "Build Y on X & forecast at X = 14",
    "question3At": 382.14,
    "question3": "Square 6 → 36 · then 108 / 36",
    "answer": "σₓ² = 36 → bᵧₓ = 3",
    "tone": "gold",
    "aCues": [
      {
        "t": 400.54,
        "text": "a = 15 → Ŷ = 15 + 3(14) = ₹57L"
      }
    ],
    "revealAt": 390.54,
    "hold": {
      "start": 360,
      "dur": 30.34,
      "end": 390.34
    }
  },
  {
    "t0": 408.27,
    "kind": "cards",
    "heading": "Your Turn · Fee Income · Check",
    "cards": [
      {
        "t": 408.27,
        "label": "Verified Answer",
        "body": "σₓ² = 36 → bᵧₓ = 3",
        "body2At": 409.27,
        "body2": "a = 15 → Ŷ = 15 + 3(14) = ₹57L",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 416,
    "kind": "cards",
    "heading": "Fee Forecast & Way 3",
    "cards": [
      {
        "t": 416,
        "label": "Result",
        "body": "Ŷ = 15 + 3(14) = ₹57 lakh",
        "body2At": 428.38,
        "body2": "Forgetting 6² gives 18 (6× too steep)",
        "tone": "gold"
      },
      {
        "t": 440.76,
        "label": "Way 3 · From r",
        "body": "bᵧₓ = r · (σᵧ / σₓ)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 452.94,
    "kind": "cards",
    "heading": "Jumbled Line Twist",
    "cards": [
      {
        "t": 452.94,
        "label": "Given",
        "body": "5Y − 20X − 100 = 0",
        "body2At": 466.39,
        "body2": "Target: lift Y by 28 units",
        "tone": "coral"
      },
      {
        "t": 479.84,
        "label": "Isolate Y",
        "body": "5Y = 100 + 20X",
        "body2At": 492.24,
        "body2": "Y = 20 + 4X (slope = 4)",
        "tone": "gold"
      },
      {
        "t": 504.64,
        "label": "Extra X Needed",
        "body": "ΔX = 28 / 4 = 7 units",
        "body2At": 516.2,
        "body2": "Intercept 20 drops out",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 524.42,
    "kind": "question",
    "heading": "Quick Check · Increment",
    "question": "Loan line: Y = 80 + 8X",
    "question2At": 530.5,
    "question2": "To lift Y by 20, how much extra X?",
    "question3At": 540,
    "question3": "Divide target rise by slope",
    "answer": "ΔX = 20 / 8 = 2.5 units",
    "tone": "teal",
    "aCues": [
      {
        "t": 551,
        "text": "Intercept 80 untouched"
      }
    ],
    "revealAt": 546.28,
    "hold": {
      "start": 535.7,
      "dur": 10.4,
      "end": 546.1
    }
  }
];
