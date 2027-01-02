window.ABM_A16_CHAPTERS = window.ABM_A16_CHAPTERS || {};
window.ABM_A16_CHAPTERS[2] = [
 {
  "t0": 407.42,
  "kind": "cards",
  "heading": "Quality 3 · Consistency",
  "cards": [
   {
    "t": 407.42,
    "label": "",
    "tone": "teal",
    "big": "As n Grows",
    "sub": "Sample size n → ∞",
    "sub2": "6 → 60 → 600 → ∞ files",
    "sub2At": 410.7
   },
   {
    "t": 421.7,
    "label": "",
    "tone": "gold",
    "big": "Consistency",
    "sub": "Bias & variance → 0 as n grows",
    "sub2": "Closes in on true parameter",
    "sub2At": 430
   },
   {
    "t": 436.6,
    "label": "",
    "tone": "coral",
    "big": "Exam Trap",
    "sub": "Unbiased ≠ Consistent",
    "sub2": "Unbiased: fixed n",
    "sub2At": 444.5,
    "sub3": "Consistent: large n",
    "sub3At": 452.8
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
    "label": "",
    "tone": "coral",
    "big": "First File Only",
    "sub": "Ignores other 99 files",
    "sub2": "Always reports file #1",
    "sub2At": 462.5,
    "sub3": "Unbiased, NOT consistent",
    "sub3At": 469.7
   },
   {
    "t": 480.9,
    "label": "",
    "tone": "teal",
    "big": "Divide by n",
    "sub": "Biased at small n",
    "sub2": "Yet consistent as n → ∞",
    "sub2At": 490.5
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
    "label": "",
    "tone": "coral",
    "big": "Midrange Flaw",
    "sub": "Only min & max files used",
    "sub2": "Ignores 4 middle files",
    "sub2At": 503,
    "sub3": "Wastes sample data",
    "sub3At": 514.6
   },
   {
    "t": 519.4,
    "label": "",
    "tone": "teal",
    "big": "Sufficiency",
    "sub": "Uses all sample information",
    "sub2": "Efficiency = min variance",
    "sub2At": 535.3,
    "sub3": "Wastes no file",
    "sub3At": 543.5
   },
   {
    "t": 551,
    "label": "",
    "tone": "gold",
    "big": "Key Link",
    "sub": "Built on a sufficient statistic",
    "sub2": "All 4 qualities",
    "sub2At": 560.8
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
    "text2": "s = √42.8 ≈ ₹6.54 lakh",
    "text3": "Shortcut: 5,260 − 6 × 29² = 214",
    "text3At": 797.4
   },
   {
    "t": 810.4,
    "text": "Why not ÷ 6?",
    "text2At": 812.6,
    "text2": "214 ÷ 6 = 35.67, too small",
    "text3": "The files huddle near x̄",
    "text3At": 821.5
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
