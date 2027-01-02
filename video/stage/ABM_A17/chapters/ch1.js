window.ABM_A17_CHAPTERS = window.ABM_A17_CHAPTERS || {};
window.ABM_A17_CHAPTERS[1] = [
  {
    "kind": "cards",
    "heading": "Homework Recap: Why a Range Matters",
    "cards": [
      {
        "t": 0.5,
        "label": "",
        "big": "Point Estimate",
        "tone": "coral",
        "sub": "Safety lane around a point estimate",
        "sub2": "n = 64 SME loans; mean = ₹45 lakh",
        "sub2At": 11.52,
        "sub3": "Population SD (σ) = ₹16 lakh",
        "sub3At": 20.04
      },
      {
        "t": 27.08,
        "label": "",
        "big": "Standard Error",
        "tone": "teal",
        "sub": "One number has zero width",
        "sub2": "SE = 16 / √64 = ₹2 lakh",
        "sub2At": 37.0,
        "sub3": "Add ± margin to show precision",
        "sub3At": 45.02
      }
    ],
    "t0": 0,
    "t1": 57.48
  },
  {
    "kind": "cards",
    "heading": "Gomti Bank, Lucknow — Kalpana's Requests",
    "cards": [
      {
        "t": 57.48,
        "label": "",
        "big": "SME Loans",
        "tone": "gold",
        "sub": "Regional Head Kalpana calls Alka",
        "sub2": "64 SME loans, mean ₹45 lakh",
        "sub2At": 64.9,
        "sub3": "Need 95% and 99% Confidence Intervals",
        "sub3At": 72.68
      },
      {
        "t": 76.78,
        "label": "",
        "big": "KYC Audit",
        "tone": "teal",
        "sub": "Farooq audited 200 accounts",
        "sub2": "40 lack updated KYC records",
        "sub2At": 83.5,
        "sub3": "95% interval, sample size (±4%)",
        "sub3At": 96.78
      }
    ],
    "t0": 57.48,
    "t1": 108.5
  },
  {
    "kind": "bell",
    "t0": 108.5,
    "t1": 130.0,
    "heading": "The Interval: Middle ± Margin",
    "steps": [
      {
        "t": 108.5,
        "text": "Interval = Point Estimate ± Margin of Error",
        "tone": "gold"
      },
      {
        "t": 120.0,
        "text": "Margin of Error = Z × Standard Error",
        "tone": "teal"
      }
    ],
    "bell": {
      "t": 108.5,
      "marks": [
        {
          "t": 113.12,
          "z": 0,
          "text": "estimate"
        },
        {
          "t": 116.72,
          "z": -1.96,
          "text": "− margin"
        },
        {
          "t": 118.88,
          "z": 1.96,
          "text": "+ margin"
        }
      ],
      "shade": [
        {
          "t": 120.0,
          "a": -1.96,
          "b": 1.96,
          "text": "",
          "tone": "teal",
          "ty": 0.3
        }
      ]
    }
  },
  {
    "kind": "list",
    "heading": "What Does \"95% Confident\" Mean?",
    "t0": 130.0,
    "t1": 190.4,
    "items": [
      {
        "t": 138.9,
        "text": "100 random samples → 100 intervals",
        "tone": "teal"
      },
      {
        "t": 149.4,
        "text": "About 95 catch the true mean, 5 miss it",
        "tone": "gold"
      },
      {
        "t": 164.0,
        "text": "The true mean is fixed; it does not jump",
        "tone": "coral"
      },
      {
        "t": 182.0,
        "text": "Trust the method, not one interval",
        "tone": "teal"
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Higher Confidence: Width & Standard Error?",
    "question": "Raise confidence: 90% → 95% → 99% (n = 64)",
    "question2": "Wider or narrower? Does SE change?",
    "question2At": 201.2,
    "hold": {
      "start": 211.93,
      "end": 218.93,
      "dur": 7.0
    },
    "revealAt": 219.24,
    "answer": "Interval gets WIDER (more sure, less precise)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 233.16,
        "text": "Standard Error stays UNCHANGED"
      },
      {
        "t": 243.74,
        "text": "Higher confidence = wider; bigger n = tighter"
      }
    ],
    "t0": 190.4,
    "t1": 253.5
  },
  {
    "kind": "question",
    "heading": "Cutting Standard Error in Half",
    "question": "SE has √n in the denominator",
    "question2": "To halve Margin of Error, multiply n by 4",
    "question2At": 264.04,
    "question3": "n = 64 gives SE = 2. What n gives SE = 1?",
    "question3At": 275.44,
    "hold": {
      "start": 284.74,
      "end": 292.74,
      "dur": 8.0
    },
    "revealAt": 292.74,
    "answer": "n = 4 × 64 = 256 (√256 = 16; 16/16 = 1)",
    "answerTone": "gold",
    "t0": 253.5,
    "t1": 311.34
  },
  {
    "kind": "bell",
    "t0": 311.34,
    "t1": 402.3,
    "heading": "Three Z Values: Both Tails Count",
    "steps": [
      {
        "t": 320.58,
        "text": "90%: 5% in each tail\nZ = 1.645",
        "tone": "gold"
      },
      {
        "t": 327.64,
        "text": "95%: 2.5% in each tail\nZ = 1.96",
        "tone": "teal"
      },
      {
        "t": 334.96,
        "text": "99%: 0.5% in each tail\nZ = 2.58 (2.576)",
        "tone": "coral"
      },
      {
        "t": 358.48,
        "text": "VaR 95% has one tail: 1.645. Interval: 1.96",
        "tone": "gold"
      },
      {
        "t": 376.36,
        "text": "±1, 2, 3 SE: 68.3%, 95.5%, 99.7%",
        "tone": "teal"
      }
    ],
    "bell": {
      "t": 311.34,
      "marks": [
        {
          "t": 320.58,
          "z": -1.645,
          "text": "−1.645",
          "to": 327.64
        },
        {
          "t": 320.58,
          "z": 1.645,
          "text": "1.645",
          "to": 327.64
        },
        {
          "t": 327.64,
          "z": -1.96,
          "text": "−1.96",
          "to": 334.96
        },
        {
          "t": 327.64,
          "z": 1.96,
          "text": "1.96",
          "to": 334.96
        },
        {
          "t": 334.96,
          "z": -2.58,
          "text": "−2.58",
          "to": 358.48
        },
        {
          "t": 334.96,
          "z": 2.58,
          "text": "2.58",
          "to": 358.48
        },
        {
          "t": 358.48,
          "z": 1.645,
          "text": "1.645",
          "sub": "one tail",
          "to": 376.36
        },
        {
          "t": 376.36,
          "z": -1,
          "text": "−1"
        },
        {
          "t": 376.36,
          "z": 1,
          "text": "1"
        },
        {
          "t": 376.36,
          "z": -2,
          "text": "−2"
        },
        {
          "t": 376.36,
          "z": 2,
          "text": "2"
        },
        {
          "t": 376.36,
          "z": -3,
          "text": "−3"
        },
        {
          "t": 376.36,
          "z": 3,
          "text": "3"
        }
      ],
      "shade": [
        {
          "t": 320.58,
          "a": -1.645,
          "b": 1.645,
          "text": "90%",
          "tone": "gold",
          "ty": 0.3,
          "to": 327.64
        },
        {
          "t": 327.64,
          "a": -1.96,
          "b": 1.96,
          "text": "95%",
          "tone": "teal",
          "ty": 0.3,
          "to": 334.96
        },
        {
          "t": 334.96,
          "a": -2.58,
          "b": 2.58,
          "text": "99%",
          "tone": "coral",
          "ty": 0.3,
          "to": 358.48
        },
        {
          "t": 358.48,
          "a": -3.3,
          "b": 1.645,
          "text": "95%",
          "tone": "gold",
          "tx": -0.2,
          "ty": 0.3,
          "to": 376.36
        }
      ]
    }
  },
  {
    "kind": "question",
    "heading": "Quick Recall: ±2 SE vs Exact 95% CI",
    "question": "Confidence level for ±2 SE?",
    "question2": "Z value for an exact 95% two-sided CI?",
    "question2At": 411.8,
    "hold": {
      "start": 414.84,
      "end": 421.84,
      "dur": 7.0
    },
    "revealAt": 422.12,
    "answer": "±2 SE = 95.5% (95.44%)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 431.8,
        "text": "Exact 95% two-sided CI → Z = 1.96"
      }
    ],
    "t0": 402.3,
    "t1": 440.5
  },
  {
    "kind": "calcSum",
    "heading": "Gomti Bank: 95% & 99% CI for SME Loans",
    "given": {
      "t": 440.5,
      "text": "x̄ = ₹45 lakh, σ = ₹16 lakh, n = 64"
    },
    "steps": [
      {
        "t": 453.18,
        "text": "SE = 16 / √64 = 16 / 8 = ₹2 lakh",
        "tone": "teal"
      },
      {
        "t": 462.36,
        "text": "95% ME = 1.96 × 2 = ₹3.92 lakh",
        "tone": "teal"
      },
      {
        "t": 472.64,
        "text": "95% CI: ₹41.08 lakh to ₹48.92 lakh",
        "tone": "teal"
      },
      {
        "t": 487.24,
        "text": "99%: 45 ± 5.16 = ₹39.84 to 50.16 lakh",
        "tone": "gold"
      }
    ],
    "t0": 440.5,
    "t1": 514.8
  },
  {
    "kind": "list",
    "heading": "Two Guardrails Before You Calculate",
    "items": [
      {
        "t": 514.8,
        "text": "1. Never use raw σ; divide by √n for SE first",
        "tone": "gold"
      },
      {
        "t": 525.1,
        "text": "2. Finite pop. (n > 5% of N): apply FPC",
        "tone": "teal"
      },
      {
        "t": 539.64,
        "text": "FPC multiplier = √[(N − n) / (N − 1)]",
        "tone": "coral"
      }
    ],
    "t0": 514.8,
    "t1": 548.84
  },
  {
    "kind": "question",
    "heading": "Your Turn: Finite Population Correction",
    "question": "σ = 12, sample n = 144, branch N = 400",
    "question2": "What is the corrected Standard Error?",
    "question2At": 557.4,
    "hold": {
      "start": 559.31,
      "end": 584.31,
      "dur": 25.0
    },
    "revealAt": 588.92,
    "answer": "Raw SE = 12 / √144 = 12 / 12 = 1",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 598.54,
        "text": "FPC = √[(400 − 144) / 399] = √(256 / 399)"
      },
      {
        "t": 606.44,
        "text": "√0.6416 = 0.80"
      },
      {
        "t": 609.26,
        "text": "Corrected SE = 1 × 0.80 = 0.80"
      }
    ],
    "t0": 548.84,
    "t1": 613.14
  },
  {
    "kind": "cards",
    "heading": "Guardrail 3: Z vs t-Distribution",
    "cards": [
      {
        "t": 613.14,
        "label": "",
        "big": "Use Z",
        "tone": "teal",
        "sub": "Large sample: n ≥ 30 (even with s)",
        "sub2": "Small n < 30 ONLY if σ is known",
        "sub2At": 618.76
      },
      {
        "t": 634.01,
        "label": "",
        "big": "Use t (df=n−1)",
        "tone": "coral",
        "sub": "Small sample: n < 30 AND σ unknown",
        "sub2": "Degrees of freedom = n − 1",
        "sub2At": 647.03
      }
    ],
    "t0": 613.14,
    "t1": 653.43
  },
  {
    "kind": "question",
    "heading": "Your Turn: 100 Gold Loans (95% CI)",
    "question": "n = 100, x̄ = ₹60,000, known σ = ₹15,000",
    "question2": "Find SE, 95% Margin of Error, and 95% CI",
    "question2At": 666.58,
    "hold": {
      "start": 671.655,
      "end": 691.65,
      "dur": 20.0
    },
    "revealAt": 703.38,
    "answer": "SE = 15,000 / √100 = ₹1,500",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 709.88,
        "text": "ME = 1.96 × 1,500 = ₹2,940"
      },
      {
        "t": 729.24,
        "text": "95% CI: ₹57,060 to ₹62,940"
      }
    ],
    "t0": 653.43,
    "t1": 732.98
  }
];
