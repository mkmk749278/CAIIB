window.ABM_A16_CHAPTERS = window.ABM_A16_CHAPTERS || {};
window.ABM_A16_CHAPTERS[2] = [
  {
    "t0": 407.42,
    "kind": "cards",
    "heading": "Quality 3 · Consistency",
    "cards": [
      {
        "t": 407.42,
        "label": "As n Grows",
        "body": "Sample size n → ∞",
        "body2At": 410.7,
        "body2": "6 → 60 → 600 → ∞ files",
        "tone": "teal"
      },
      {
        "t": 421.7,
        "label": "Consistency",
        "body": "Bias & variance → 0 as n grows",
        "body2At": 430,
        "body2": "Closes in on true parameter",
        "tone": "gold"
      },
      {
        "t": 436.6,
        "label": "Exam Trap",
        "body": "Unbiased ≠ Consistent",
        "body2At": 444.5,
        "body2": "Unbiased: fixed n",
        "body3At": 452.8,
        "body3": "Consistent: large n",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 460.1,
    "kind": "cards",
    "heading": "Unbiased ≠ Consistent · Proof",
    "cards": [
      {
        "t": 460.1,
        "label": "First File Only",
        "body": "Ignores other 99 files",
        "body2At": 462.5,
        "body2": "Always reports file #1",
        "body3At": 469.7,
        "body3": "Unbiased, NOT consistent",
        "tone": "coral"
      },
      {
        "t": 480.9,
        "label": "Divide by n",
        "body": "Biased at small n",
        "body2At": 490.5,
        "body2": "Yet consistent as n → ∞",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 499.34,
    "kind": "cards",
    "heading": "Quality 4 · Sufficiency",
    "cards": [
      {
        "t": 499.34,
        "label": "Midrange Flaw",
        "body": "Only min & max files used",
        "body2At": 503,
        "body2": "Ignores 4 middle files",
        "body3At": 514.6,
        "body3": "Wastes sample data",
        "tone": "coral"
      },
      {
        "t": 519.4,
        "label": "Sufficiency",
        "body": "Uses all sample information",
        "body2At": 535.3,
        "body2": "Efficiency = min variance",
        "body3At": 543.5,
        "body3": "Wastes no file",
        "tone": "teal"
      },
      {
        "t": 551,
        "label": "Key Link",
        "body": "Min variance = sufficient",
        "body2At": 560.8,
        "body2": "All 4 qualities",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 527.5,
      "text": "No extra info left",
      "tone": "gold"
    }
  },
  {
    "t0": 574.46,
    "kind": "question",
    "heading": "Conceptual Check · Name the Quality",
    "question": "Two-part conceptual check",
    "question2At": 577.6,
    "question2": "1. Sample grows 20 → 2,000; mean closes in",
    "revealAt": 607.72,
    "answer": "1. Consistency (as n grows large)",
    "answerTone": "teal",
    "hold": {
      "start": 597.5,
      "end": 607.5,
      "dur": 10
    },
    "question3At": 589,
    "question3": "2. Two unbiased rules; smaller variance wins",
    "aCues": [
      {
        "t": 615.1,
        "text": "2. Efficiency (smallest variance)"
      },
      {
        "t": 620.2,
        "text": "Trap: 'as n grows' = Consistency"
      },
      {
        "t": 628,
        "text": "Never pick Unbiased for large-n clues"
      }
    ]
  },
  {
    "t0": 634.52,
    "kind": "calcSum",
    "heading": "Worked Example · Sample Mean x̄",
    "given": {
      "t": 634.52,
      "text": "Calculator work at Gomti Bank",
      "text2At": 639.6,
      "text2": "6 loans (₹ L): 20, 24, 28, 30, 34, 38",
      "text3At": 649.8,
      "text3": "Unbiased mean: x̄ = Σx ÷ 6"
    },
    "steps": [
      {
        "t": 659.5,
        "text": "20 + 24 + 28 = 72",
        "text2At": 669,
        "text2": "72 + 30 + 34 + 38 = 174"
      },
      {
        "t": 678.4,
        "text": "Divide by 6: 174 ÷ 6 = 29"
      },
      {
        "t": 684.5,
        "text": "Point estimate x̄ = ₹29 lakh"
      }
    ]
  },
  {
    "t0": 691.14,
    "kind": "calcSum",
    "heading": "Worked Example · Squared Gaps from 29",
    "given": {
      "t": 691.14,
      "text": "Unbiased variance s² & SD s (x̄ = 29)",
      "text2At": 704.5,
      "text2": "Square each gap (x − 29) and sum"
    },
    "steps": [
      {
        "t": 714.2,
        "text": "20 − 29 = −9 → (−9)² = 81",
        "text2At": 719.4,
        "text2": "24−29=−5 (25) · 28−29=−1 (1)"
      },
      {
        "t": 729.8,
        "text": "30 − 29 = +1 → (+1)² = 1",
        "text2At": 734.5,
        "text2": "34−29=+5 (25) · 38−29=+9 (81)",
        "text3At": 740.2,
        "text3": "38 − 29 = +9 → 9² = 81"
      },
      {
        "t": 746.1,
        "text": "Sum: 81 + 25 + 1 + 1 = 108",
        "text2At": 755.5,
        "text2": "108 + 25 + 81 = 214"
      }
    ]
  },
  {
    "t0": 762.92,
    "kind": "calcSum",
    "heading": "Unbiased Variance s² (Divide by n − 1)",
    "given": {
      "t": 762.92,
      "text": "Σ(x − x̄)² = 214",
      "text2At": 766.3,
      "text2": "Divide by 6 or by (6 − 1) = 5?",
      "text3At": 771.4,
      "text3": "Divide by n − 1 = 5"
    },
    "steps": [
      {
        "t": 775.4,
        "text": "214 ÷ 5 = 42.8",
        "text2At": 780.8,
        "text2": "Unbiased variance s² = 42.8"
      },
      {
        "t": 784.1,
        "text": "s = √42.8 ≈ 6.5422",
        "text2At": 793.9,
        "text2": "Sample SD s ≈ ₹6.54 lakh"
      },
      {
        "t": 797.4,
        "text": "Shortcut: 5,260 − 6×29² = 214"
      },
      {
        "t": 810.4,
        "text": "Why not ÷ 6?",
        "text2At": 812.6,
        "text2": "214 ÷ 6 = 35.67 (too small!)",
        "text3At": 821.5,
        "text3": "Sample huddles near x̄"
      },
      {
        "t": 833.6,
        "text": "Always divide by n − 1",
        "text2At": 838.6,
        "text2": "Mean ₹29 L · Spread ≈ ₹6.54 L"
      }
    ]
  }
];
