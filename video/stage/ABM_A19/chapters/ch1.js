window.ABM_A19_CHAPTERS = window.ABM_A19_CHAPTERS || {};
window.ABM_A19_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Linear Regression · Recap",
    "cards": [
      {
        "t": 0.5,
        "label": "",
        "tone": "teal",
        "big": "Homework Check",
        "sub": "r = −0.70 → r² = +0.49",
        "sub2": "49% explained · 51% not",
        "sub2At": 10.5
      },
      {
        "t": 20.06,
        "label": "",
        "tone": "gold",
        "big": "Today's Goal",
        "sub": "Turn two columns into a forecast"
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
        "label": "",
        "tone": "teal",
        "big": "Last 5 Months",
        "sub": "Spend X: ₹2L → ₹10L",
        "sub2": "Deposits Y: ₹10 cr → ₹28 cr",
        "sub2At": 41.19
      },
      {
        "t": 53,
        "label": "",
        "tone": "gold",
        "big": "Budget Question",
        "sub": "If X = ₹12L → Expected Y?"
      },
      {
        "t": 64.26,
        "label": "",
        "tone": "coral",
        "big": "Roadmap",
        "sub": "Two lines · r · Error band"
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
        "label": "",
        "tone": "gold",
        "big": "Equation",
        "sub": "Ŷ = a + bᵧₓ · X",
        "sub2": "X = driver · Y = outcome",
        "sub2At": 85
      },
      {
        "t": 95,
        "label": "",
        "tone": "teal",
        "big": "Intercept (a)",
        "sub": "Value of Y when X = 0",
        "sub2": "Where the line crosses the Y axis",
        "sub2At": 101.5
      },
      {
        "t": 108,
        "label": "",
        "tone": "coral",
        "big": "Slope (bᵧₓ)",
        "sub": "Change in Y per +1 unit of X"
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
        "label": "",
        "tone": "gold",
        "big": "OLS Rule",
        "sub": "Minimise Σ(Y − Ŷ)²",
        "sub2": "Smallest squared vertical errors",
        "sub2At": 127
      },
      {
        "t": 133,
        "label": "",
        "tone": "coral",
        "big": "Why Square?",
        "sub": "+ and − misses would cancel",
        "sub2": "A terrible line would look spotless",
        "sub2At": 139.3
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
        "label": "",
        "tone": "gold",
        "big": "Golden Rule",
        "sub": "Predict Y → X sits at bottom",
        "sub2": "Same rule in all three ways",
        "sub2At": 152.54
      },
      {
        "t": 159.48,
        "label": "",
        "tone": "teal",
        "big": "Way 1 · Deviations",
        "sub": "bᵧₓ = Σ(x·y) / Σx²",
        "sub2": "x, y = gaps from their averages",
        "sub2At": 167.76
      },
      {
        "t": 176.04,
        "label": "",
        "tone": "coral",
        "big": "Intercept",
        "sub": "a = Ȳ − bᵧₓ · X̄",
        "sub2": "Line passes through (X̄, Ȳ)",
        "sub2At": 184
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
        "label": "",
        "tone": "teal",
        "big": "Inputs",
        "sub": "X̄ = 6 · Ȳ = 18",
        "sub2": "Σx² = 40 · Σxy = 88",
        "sub2At": 203
      },
      {
        "t": 210.66,
        "label": "",
        "tone": "gold",
        "big": "Slope bᵧₓ",
        "sub": "88 / 40 = 2.20",
        "sub2": "+₹2.20 cr per +₹1L spend",
        "sub2At": 222.4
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
        "label": "",
        "tone": "teal",
        "big": "Intercept a",
        "sub": "18 − 2.20(6) = 4.80",
        "sub2": "Ŷ = 4.80 + 2.20X",
        "sub2At": 243.89
      },
      {
        "t": 255.74,
        "label": "",
        "tone": "gold",
        "big": "Forecast (X = 12)",
        "sub": "4.80 + 2.20(12) = ₹31.20 cr",
        "sub2": "Grounded budget estimate",
        "sub2At": 265.74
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
        "label": "",
        "tone": "teal",
        "big": "Inputs",
        "sub": "Cov = 108 · σₓ = 6",
        "sub2": "X̄ = 10 · Ȳ = 45 · X = 14",
        "sub2At": 318.19
      },
      {
        "t": 329.84,
        "label": "",
        "tone": "coral",
        "big": "Formula",
        "sub": "bᵧₓ = Cov(X,Y) / σₓ²",
        "sub2": "Square σₓ to get variance!",
        "sub2At": 339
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
        "label": "",
        "tone": "gold",
        "big": "Verified Answer",
        "sub": "σₓ² = 36 → bᵧₓ = 3",
        "sub2": "a = 15 → Ŷ = 15 + 3(14) = ₹57L",
        "sub2At": 409.27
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
        "label": "",
        "tone": "gold",
        "big": "Result",
        "sub": "Ŷ = 15 + 3(14) = ₹57 lakh",
        "sub2": "Forgetting 6² gives 18 (6× too steep)",
        "sub2At": 428.38
      },
      {
        "t": 440.76,
        "label": "",
        "tone": "teal",
        "big": "Way 3 · From r",
        "sub": "bᵧₓ = r · (σᵧ / σₓ)"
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
        "label": "",
        "tone": "coral",
        "big": "Given",
        "sub": "5Y − 20X − 100 = 0",
        "sub2": "Target: lift Y by 28 units",
        "sub2At": 466.39
      },
      {
        "t": 479.84,
        "label": "",
        "tone": "gold",
        "big": "Isolate Y",
        "sub": "5Y = 100 + 20X",
        "sub2": "Y = 20 + 4X (slope = 4)",
        "sub2At": 492.24
      },
      {
        "t": 504.64,
        "label": "",
        "tone": "teal",
        "big": "Extra X Needed",
        "sub": "ΔX = 28 / 4 = 7 units",
        "sub2": "Intercept 20 drops out",
        "sub2At": 516.2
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
