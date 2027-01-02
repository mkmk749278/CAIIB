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
        "sub2": "n = 64 SME loans; mean = ₹ 45 lakh",
        "sub2At": 11.52,
        "sub3": "Population SD (σ) = ₹ 16 lakh",
        "sub3At": 12.12
      },
      {
        "t": 27.08,
        "label": "",
        "big": "Standard Error",
        "tone": "teal",
        "sub": "SE = 16 / √64 = 16 / 8 = ₹ 2 lakh",
        "sub2": "Add ± Margin of Error for precision",
        "sub2At": 27.68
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
        "sub2": "64 SME loans, mean ₹ 45 lakh",
        "sub2At": 64.9,
        "sub3": "Need 95% and 99% Confidence Intervals",
        "sub3At": 65.5
      },
      {
        "t": 76.78,
        "label": "",
        "big": "KYC Audit",
        "tone": "teal",
        "sub": "Farooq: 40 of 200 accounts lack KYC",
        "sub2": "Need 95% CI + sample size (±4% cap)",
        "sub2At": 77.38,
        "sub3": "Watch the rounding trap",
        "sub3At": 105.68
      }
    ],
    "t0": 57.48,
    "t1": 108.5
  },
  {
    "kind": "list",
    "heading": "Confidence Interval Skeleton & Meaning",
    "items": [
      {
        "t": 108.5,
        "text": "CI = Point Estimate ± Margin of Error",
        "tone": "gold"
      },
      {
        "t": 120.0,
        "text": "Margin of Error = Critical Z × Standard Error",
        "tone": "teal"
      },
      {
        "t": 149.4,
        "text": "95% confident = ~95 of 100 intervals catch mean",
        "tone": "coral"
      },
      {
        "t": 170.16,
        "text": "Confidence is in the method, not a moving mean",
        "tone": "gold"
      }
    ],
    "t0": 108.5,
    "t1": 190.4
  },
  {
    "kind": "question",
    "heading": "Higher Confidence: Width & Standard Error?",
    "question": "Raise confidence: 90% -> 95% -> 99% (n = 64)",
    "question2": "Does CI get wider or narrower? Does SE change?",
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
    "kind": "cards",
    "heading": "Three Critical Z Values (Two-Sided)",
    "cards": [
      {
        "t": 311.34,
        "label": "",
        "big": "90% -> 1.645",
        "tone": "gold",
        "sub": "Carry all 3 Z values in your head",
        "sub2": "5% in each tail; Z = 1.645",
        "sub2At": 319.02
      },
      {
        "t": 325.66,
        "label": "",
        "big": "95% -> 1.96",
        "tone": "teal",
        "sub": "2.5% in each tail; Z = 1.96",
        "sub2": "VaR 95% is 1-tail (1.645); CI is 1.96",
        "sub2At": 358.48
      },
      {
        "t": 332.68,
        "label": "",
        "big": "99% -> 2.58",
        "tone": "coral",
        "sub": "0.5% in each tail; Z = 2.58 (2.576)",
        "sub2": "±1/2/3 SE: 68.3% / 95.5% / 99.7%",
        "sub2At": 376.36
      }
    ],
    "t0": 311.34,
    "t1": 402.3
  },
  {
    "kind": "question",
    "heading": "Quick Recall: ±2 SE vs Exact 95% CI",
    "question": "Confidence level for ±2 SE?",
    "question2": "Z value for an exact 95% two-sided CI?",
    "question2At": 402.9,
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
        "t": 422.72,
        "text": "Exact 95% two-sided CI -> Z = 1.96"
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
      "text": "x̄ = ₹ 45 lakh, σ = ₹ 16 lakh, n = 64"
    },
    "steps": [
      {
        "t": 453.18,
        "text": "SE = 16 / √64 = 16 / 8 = ₹ 2 lakh",
        "tone": "teal"
      },
      {
        "t": 462.36,
        "text": "95% ME = 1.96 × 2 = ₹ 3.92 lakh",
        "tone": "teal"
      },
      {
        "t": 472.64,
        "text": "95% CI: ₹ 41.08 lakh to ₹ 48.92 lakh",
        "tone": "teal"
      },
      {
        "t": 487.24,
        "text": "99% CI: 45 ± 5.16 = ₹ 39.84 to 50.16 L",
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
        "sub2At": 613.74
      },
      {
        "t": 634.01,
        "label": "",
        "big": "Use t (df=n−1)",
        "tone": "coral",
        "sub": "Small sample: n < 30 AND σ unknown",
        "sub2": "Degrees of freedom = n − 1",
        "sub2At": 634.61
      }
    ],
    "t0": 613.14,
    "t1": 653.43
  },
  {
    "kind": "question",
    "heading": "Your Turn: 100 Gold Loans (95% CI)",
    "question": "n = 100, x̄ = ₹ 60,000, known σ = ₹ 15,000",
    "question2": "Find SE, 95% Margin of Error, and 95% CI",
    "question2At": 654.03,
    "hold": {
      "start": 671.655,
      "end": 691.65,
      "dur": 20.0
    },
    "revealAt": 703.38,
    "answer": "SE = 15,000 / √100 = ₹ 1,500",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 709.88,
        "text": "ME = 1.96 × 1,500 = ₹ 2,940"
      },
      {
        "t": 710.48,
        "text": "95% CI: ₹ 57,060 to ₹ 62,940"
      }
    ],
    "t0": 653.43,
    "t1": 732.98
  }
];
