window.D06B_CHAPTERS = window.D06B_CHAPTERS || {};
window.D06B_CHAPTERS[6] = [
  {
    "t0": 682.287,
    "kind": "cards",
    "heading": "Worked Case · Godavari Bank",
    "cards": [
      {
        "t": 688.287,
        "label": "Assets (RSA)",
        "body": "₹8,000 cr · 3.20 yrs",
        "tone": "teal"
      },
      {
        "t": 693.227,
        "label": "Liabilities (RSL)",
        "body": "₹6,000 cr · 2.00 yrs",
        "tone": "gold"
      },
      {
        "t": 697.247,
        "label": "Equity & Shock",
        "body": "₹1,200 cr · +200 bps",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 702.567,
    "kind": "calcSum",
    "heading": "Godavari Bank · Step 1 (Duration Gap)",
    "given": {
      "t": 702.567,
      "text": "RSA ₹8,000 (3.20y) · RSL ₹6,000 (2.00y)"
    },
    "prompt": {
      "t": 706.747,
      "until": 715.957,
      "text": "DG = 3.20 − (6,000 / 8,000) × 2.00 = ?"
    },
    "steps": [
      {
        "t": 715.957,
        "text": "6,000 / 8,000 = 0.75",
        "tone": "teal"
      },
      {
        "t": 719.447,
        "text": "0.75 × 2.00 = 1.50",
        "tone": "teal"
      },
      {
        "t": 724.637,
        "text": "DG = 3.20 − 1.50 = 1.70 years",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 707.747,
      "end": 715.747,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 726.647,
    "kind": "calcSum",
    "heading": "Godavari Bank · Step 2 (Outlier Test)",
    "given": {
      "t": 726.647,
      "text": "DG 1.70y · RSA ₹8,000 · Equity ₹1,200 · +2%"
    },
    "prompt": {
      "t": 730.967,
      "until": 742.227,
      "text": "ΔEquity (₹ cr & %) and Outlier?"
    },
    "steps": [
      {
        "t": 746.059,
        "text": "−1.70 × ₹8,000 × 2% = −₹272 cr",
        "tone": "teal"
      },
      {
        "t": 749.647,
        "text": "272 / 1,200 = 22.67% > 20% → OUTLIER",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 731.977,
      "end": 741.977,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 754.387,
    "kind": "calcSum",
    "heading": "Godavari Bank · Step 3 (After Swap)",
    "given": {
      "t": 756.007,
      "text": "New DG 1.20y · RSA ₹8,000 · Equity ₹1,200"
    },
    "prompt": {
      "t": 760.207,
      "until": 771.467,
      "text": "New % fall in Equity = ?"
    },
    "steps": [
      {
        "t": 775.167,
        "text": "−1.20 × ₹8,000 × 2% = −₹192 cr",
        "tone": "teal"
      },
      {
        "t": 778.207,
        "text": "192 / 1,200 = 16.0% ≤ 20% → Safe!",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 761.287,
      "end": 771.287,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 781.467,
    "kind": "trap",
    "heading": "Two Slips That Cost Marks",
    "myth": {
      "t": 783.627,
      "label": "Slip 1 · Denominator",
      "body": "Divide ΔEquity by Equity — never RSA",
      "tone": "coral"
    },
    "truth": {
      "t": 787.407,
      "label": "Slip 2 · Basis Points",
      "body": "200 bps = 2% (0.02) — never 20%",
      "tone": "gold"
    },
    "foot": {
      "t": 789.459,
      "text": "Next: 6 exam questions (1 sum, no options)",
      "tone": "teal"
    },
    "hold": {
      "start": 793.637,
      "end": 796.637,
      "dur": 3.0
    }
  }
];
