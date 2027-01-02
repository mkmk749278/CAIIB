window.ABM_A12_CHAPTERS = window.ABM_A12_CHAPTERS || {};
window.ABM_A12_CHAPTERS[1] = [
  {
    "kind": "calcSum",
    "heading": "Poisson Homework Recap",
    "given": {
      "t": 0.64,
      "text": "Poisson variance = 16"
    },
    "steps": [
      {
        "t": 3.62,
        "text": "Mean = Variance = 16",
        "tone": "teal"
      },
      {
        "t": 9.3,
        "text": "Standard deviation = √16 = 4",
        "tone": "gold"
      }
    ],
    "t0": 0,
    "t1": 13.38
  },
  {
    "kind": "cards",
    "heading": "Lucknow Personal Loans: Two Questions",
    "cards": [
      {
        "t": 13.38,
        "label": "",
        "big": "Given Curve",
        "tone": "teal",
        "sub": "Kalpana's review for Branch Head Alka",
        "sub2": "Mean = 18 days, SD = 4 days (Normal)",
        "sub2At": 21.84,
        "sub3": "One bell curve answers both questions",
        "sub3At": 43.2
      },
      {
        "t": 32.14,
        "label": "",
        "big": "Two Targets",
        "tone": "gold",
        "sub": "Share passing 24-day promise?",
        "sub2": "Exact day marking slowest 5%?",
        "sub2At": 40.76,
        "sub3": "z-score -> table -> reverse to day",
        "sub3At": 47.78
      }
    ],
    "t0": 13.38,
    "t1": 56.92
  },
  {
    "kind": "list",
    "heading": "Normal Distribution: Core Properties",
    "items": [
      {
        "t": 56.92,
        "text": "Most loans cluster near 18 days; few < 6 or > 30",
        "tone": "gold"
      },
      {
        "t": 72.72,
        "text": "Smooth, symmetric, bell-shaped continuous curve",
        "tone": "teal"
      },
      {
        "t": 102.6,
        "text": "Mean = Median = Mode = 18 days (central peak)",
        "tone": "coral"
      },
      {
        "t": 113.1,
        "text": "Total area = 1.00 (0.50 left + 0.50 right)",
        "tone": "gold"
      }
    ],
    "t0": 56.92,
    "t1": 87.02
  },
  {
    "kind": "cards",
    "heading": "Continuous Curve & Two Parameters",
    "cards": [
      {
        "t": 87.02,
        "label": "",
        "big": "Continuous",
        "tone": "teal",
        "sub": "Fractional values allowed (18.4 days)",
        "sub2": "Never a discrete distribution",
        "sub2At": 100.68
      },
      {
        "t": 124.38,
        "label": "",
        "big": "μ and σ",
        "tone": "gold",
        "sub": "Tails approach axis, never touch it",
        "sub2": "μ sets centre; σ sets spread/width",
        "sub2At": 135.0
      }
    ],
    "t0": 87.02,
    "t1": 143.24
  },
  {
    "kind": "cards",
    "heading": "Empirical Rule (μ = 18, σ = 4 Days)",
    "cards": [
      {
        "t": 143.24,
        "label": "",
        "big": "±1σ: 68.26%",
        "tone": "teal",
        "sub": "Quick mental ruler around the centre",
        "sub2": "18 − 4 = 14 to 18 + 4 = 22 days",
        "sub2At": 157.16,
        "sub3": "68.26% of files (~68%)",
        "sub3At": 167.22
      },
      {
        "t": 176.04,
        "label": "",
        "big": "±2σ: 95.44%",
        "tone": "gold",
        "sub": "18 − 8 = 10 to 18 + 8 = 26 days",
        "sub2": "95.44% of files (~95% or 95.5%)",
        "sub2At": 187.22
      },
      {
        "t": 199.68,
        "label": "",
        "big": "±3σ: 99.73%",
        "tone": "teal",
        "sub": "18 − 12 = 6 to 18 + 12 = 30 days",
        "sub2": "99.73%: almost every branch file",
        "sub2At": 213.08
      }
    ],
    "t0": 143.24,
    "t1": 215.4
  },
  {
    "kind": "cards",
    "heading": "Exact Middle Bands vs ±2σ Trap",
    "cards": [
      {
        "t": 215.4,
        "label": "",
        "big": "Watch ±2σ",
        "tone": "coral",
        "sub": "±2σ holds 95.44%, not exact 95.00%",
        "sub2": "Exact 95% = ±1.96σ; exact 99% = ±2.58σ",
        "sub2At": 228.04
      },
      {
        "t": 241.92,
        "label": "",
        "big": "Exact Pairs",
        "tone": "gold",
        "sub": "Exact 90% = ±1.645σ",
        "sub2": "90%: 1.645 | 95%: 1.96 | 99%: 2.58",
        "sub2At": 249.28
      }
    ],
    "t0": 215.4,
    "t1": 261.36
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow Exact Middle 95% Band",
    "given": {
      "t": 261.36,
      "text": "μ = 18 days, σ = 4 days, z = ±1.96"
    },
    "steps": [
      {
        "t": 265.12,
        "text": "1.96 × 4 = 7.84 days",
        "tone": "teal"
      },
      {
        "t": 270.46,
        "text": "18 − 7.84 = 10.16 days",
        "tone": "teal"
      },
      {
        "t": 274.62,
        "text": "18 + 7.84 = 25.84 days",
        "tone": "teal"
      },
      {
        "t": 279.2,
        "text": "Bands: 68%, 95%, 99.7%; exact 95%: 1.96",
        "tone": "gold"
      }
    ],
    "t0": 261.36,
    "t1": 287.48
  },
  {
    "kind": "question",
    "heading": "Your Turn: 95.44% Band",
    "question": "Account opening: Normal, mean = 20 minutes, SD = 3 minutes",
    "question2": "Between which two minute marks do 95.44% of accounts fall?",
    "question2At": 297.8,
    "hold": {
      "start": 302.34,
      "end": 312.34,
      "dur": 10.0
    },
    "revealAt": 312.56,
    "answer": "95.44% = ±2σ -> 2 × 3 = 6 minutes",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 320.66,
        "text": "20 − 6 = 14 min to 20 + 6 = 26 min"
      },
      {
        "t": 324.84,
        "text": "Manager rule: past 30 days = true red flag"
      }
    ],
    "t0": 287.48,
    "t1": 339.82
  },
  {
    "kind": "list",
    "heading": "The z-Score (Standard Normal Variate)",
    "items": [
      {
        "t": 339.82,
        "text": "24 days sits between 1σ and 2σ above 18",
        "tone": "gold"
      },
      {
        "t": 351.9,
        "text": "One universal ruler for days, rupees, or marks",
        "tone": "teal"
      },
      {
        "t": 360.52,
        "text": "Convert raw x into z-score (mean 0, SD 1)",
        "tone": "coral"
      },
      {
        "t": 380.34,
        "text": "Formula: z = (x − μ) ÷ σ",
        "tone": "gold"
      }
    ],
    "t0": 339.82,
    "t1": 389.08
  },
  {
    "kind": "calcSum",
    "heading": "Forward z-Score: 24-Day Promise",
    "given": {
      "t": 389.08,
      "text": "x = 24 days, μ = 18 days, σ = 4 days"
    },
    "steps": [
      {
        "t": 400.18,
        "text": "24 − 18 = 6 (hit = first)",
        "tone": "teal"
      },
      {
        "t": 405.66,
        "text": "6 ÷ 4 = +1.50",
        "tone": "teal"
      },
      {
        "t": 411.08,
        "text": "Always press = before dividing",
        "tone": "teal"
      },
      {
        "t": 414.12,
        "text": "Avoids 18 ÷ 4 running first on phone",
        "tone": "gold"
      }
    ],
    "t0": 389.08,
    "t1": 426.6
  },
  {
    "kind": "calcSum",
    "heading": "Negative z-Score: Fast 12-Day File",
    "given": {
      "t": 426.6,
      "text": "x = 12 days, μ = 18 days, σ = 4 days"
    },
    "steps": [
      {
        "t": 430.6,
        "text": "12 − 18 = −6",
        "tone": "teal"
      },
      {
        "t": 435.58,
        "text": "−6 ÷ 4 = −1.50",
        "tone": "teal"
      },
      {
        "t": 440.26,
        "text": "Minus z = left of mean, never < 0 chance",
        "tone": "teal"
      },
      {
        "t": 446.84,
        "text": "12 days is 1.5 SD faster than average",
        "tone": "gold"
      }
    ],
    "t0": 426.6,
    "t1": 455.3
  },
  {
    "kind": "question",
    "heading": "Your Turn: Slow 28-Day File",
    "question": "Lucknow desk: mean = 18 days, SD = 4 days, file = 28 days",
    "question2": "What is its z-score?",
    "question2At": 464.92,
    "hold": {
      "start": 466.43,
      "end": 476.43,
      "dur": 10.0
    },
    "revealAt": 476.64,
    "answer": "28 − 18 = 10; 10 ÷ 4 = +2.50",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 482.9,
        "text": "2.5 SD slower than branch average"
      },
      {
        "t": 487.74,
        "text": "z lets Alka compare days vs hours fairly"
      }
    ],
    "t0": 455.3,
    "t1": 510.32
  }
];
