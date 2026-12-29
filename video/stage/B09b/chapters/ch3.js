window.B09B_CHAPTERS = window.B09B_CHAPTERS || {};
window.B09B_CHAPTERS[3] = [
  {
    "t0": 589.34,
    "kind": "cards",
    "heading": "Single-Position VaR Formula",
    "cards": [
      {
        "t": 589.34,
        "label": "Formula",
        "big": "P × σ × z × √t",
        "sub": "Position · Vol · z · Days",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 600.0,
    "kind": "cards",
    "heading": "One-Tailed Z-Scores",
    "cards": [
      {
        "t": 600.0,
        "label": "95% Confidence",
        "big": "z = 1.65",
        "sub": "Exact: 1.645",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 608.82,
        "label": "99% Confidence",
        "big": "z = 2.33",
        "sub": "Exact: 2.326",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 620.14,
    "kind": "trap",
    "heading": "Printed Z-Score Rule",
    "myth": {
      "t": 620.14,
      "label": "Override Printed z?",
      "body": "Question prints z = 2.0 for 95%"
    },
    "truth": {
      "t": 629.0,
      "label": "Always Obey It",
      "body": "Use printed z = 2.0 (NOT 1.65)"
    }
  },
  {
    "t0": 634.8,
    "kind": "calcSum",
    "heading": "Printed Z-Score Example",
    "given": {
      "t": 634.8,
      "text": "₹60,000 · σ = 2% · printed z = 2"
    },
    "steps": [
      {
        "t": 639.0,
        "text": "1σ = ₹60,000 × 2% = ₹1,200",
        "tone": "teal"
      },
      {
        "t": 644.0,
        "text": "VaR = ₹1,200 × 2 = ₹2,400",
        "tone": "gold"
      },
      {
        "t": 649.0,
        "text": "Using 1.65 → ₹1,980 (WRONG!)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 654.75,
    "kind": "cards",
    "heading": "Two Unit Traps",
    "cards": [
      {
        "t": 654.75,
        "label": "Shares",
        "big": "Qty × Price",
        "sub": "Find position first",
        "tone": "gold"
      },
      {
        "t": 664.0,
        "label": "Units",
        "big": "₹1 cr = 100 L",
        "sub": "0.8842 cr = 88.42 L",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 657.2,
        "text": "Qty × Price = Position",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 675.81,
    "kind": "calcSum",
    "heading": "Sum 1 · ₹100 cr Bond Book",
    "given": {
      "t": 675.81,
      "text": "₹100 cr · σ = 0.80% · 99% (z = 2.33)"
    },
    "prompt": {
      "t": 687.23,
      "until": 706.37,
      "text": "1-day VaR (₹ crore) = ?"
    },
    "steps": [
      {
        "t": 706.37,
        "text": "100 × 0.8% × 2.33 = ₹1.864 cr",
        "tone": "gold"
      },
      {
        "t": 715.21,
        "text": "Rounded: ₹1.86 crore",
        "tone": "teal"
      },
      {
        "t": 722.63,
        "text": "No % key → ₹186 cr (WRONG!)",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 694.084,
      "end": 706.084,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 731.85,
    "kind": "cards",
    "heading": "Bond Price + Paise Move",
    "cards": [
      {
        "t": 731.85,
        "label": "Given",
        "big": "₹98.50",
        "sub": "1σ = 30 paise · 99%",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 741.0,
        "label": "Convert",
        "big": "₹0.30",
        "sub": "30p ÷ 100",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 743.5,
        "text": "Divide paise by 100 first",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 749.5,
    "kind": "equation",
    "heading": "Step 1 · VaR in Rupees",
    "eq": "₹0.30 × 2.33 = ₹0.699 (~70p)",
    "sub": "Bond price cancels out!",
    "tone": "gold"
  },
  {
    "t0": 763.0,
    "kind": "equation",
    "heading": "Step 2 · Worst Bond Price",
    "eq": "₹98.50 − ₹0.70 = ₹97.80",
    "sub": "99% confidence floor",
    "tone": "teal"
  },
  {
    "t0": 776.5,
    "kind": "cards",
    "heading": "Paise Conversion Trap",
    "cards": [
      {
        "t": 776.5,
        "label": "Right",
        "big": "÷ 100",
        "sub": "₹0.70 move",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 782.0,
        "label": "Wrong",
        "big": "No ÷ 100",
        "sub": "100× inflated VaR",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 791.35,
    "kind": "equation",
    "heading": "Sum 2 · 10-Day VaR",
    "eq": "1-Day VaR = ₹1.864 cr",
    "sub": "Scale by √10 — never × 10",
    "tone": "gold"
  },
  {
    "t0": 802.0,
    "kind": "equation",
    "heading": "Scaling Trap",
    "eq": "Wrong: ×10 = ₹18.64 cr",
    "sub": "Right: √10 = 3.162",
    "tone": "coral"
  },
  {
    "t0": 813.0,
    "kind": "calcSum",
    "heading": "Sum 2 · Your Turn",
    "given": {
      "t": 813.0,
      "text": "1-day VaR = ₹1.864 cr"
    },
    "prompt": {
      "t": 813.63,
      "until": 828.59,
      "text": "10-day VaR = ?"
    },
    "steps": [
      {
        "t": 828.59,
        "text": "√10 × 1.864 = ₹5.89 crore",
        "tone": "gold"
      },
      {
        "t": 833.85,
        "text": "Trap: × 10 = ₹18.64 cr (WRONG)",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 836.0,
        "text": "Assumes IID daily returns",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 820.284,
      "end": 828.284,
      "dur": 8.0
    }
  },
  {
    "t0": 841.13,
    "kind": "calcSum",
    "heading": "Sum 3 · Shift Confidence",
    "given": {
      "t": 841.13,
      "text": "95% VaR = ₹3.30 cr (z=1.65 → 2.33)"
    },
    "prompt": {
      "t": 851.31,
      "until": 874.79,
      "text": "99% 1-day VaR = ?"
    },
    "steps": [
      {
        "t": 874.79,
        "text": "3.30 ÷ 1.65 × 2.33 = ₹4.66 cr",
        "tone": "gold"
      },
      {
        "t": 887.05,
        "text": "NOT 99 ÷ 95 (₹3.44 cr)!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 862.514,
      "end": 874.514,
      "dur": 12.0,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 844.1,
        "text": "95% VaR = ₹3.30 cr",
        "tone": "gold"
      },
      {
        "t": 859.3,
        "text": "Pause & press keys",
        "tone": "teal"
      },
      {
        "t": 884.0,
        "text": "Answer: ₹4.66 crore",
        "tone": "gold"
      },
      {
        "t": 892.4,
        "text": "Always use z-ratio",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 898.37,
    "kind": "question",
    "heading": "Scaling Check 1 · Days",
    "question": "1 day → 4 days. VaR multiplies by?",
    "revealAt": 911.05,
    "answer": "× 2 (√4 = 2)",
    "hold": {
      "start": 906.754,
      "end": 910.754,
      "dur": 4.0
    },
    "foots": [
      {
        "t": 900.1,
        "text": "1 day → 4 days = ?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 913.43,
    "kind": "question",
    "heading": "Scaling Check 2 · Confidence",
    "question": "99% → 95% confidence. VaR gets?",
    "revealAt": 924.87,
    "answer": "Smaller (z: 2.33 → 1.65)",
    "hold": {
      "start": 920.634,
      "end": 924.634,
      "dur": 4.0
    }
  },
  {
    "t0": 930.07,
    "kind": "cards",
    "heading": "Scaling Summary",
    "cards": [
      {
        "t": 930.07,
        "label": "Single Position",
        "big": "P × σ × z × √t",
        "sub": "Core formula",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 938.5,
        "label": "Scale By",
        "big": "√t & z-ratio",
        "sub": "Always obey printed z",
        "tone": "teal"
      }
    ]
  }
];
