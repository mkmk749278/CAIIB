window.B11b_CHAPTERS = window.B11b_CHAPTERS || {};
window.B11b_CHAPTERS[2] = [
  {
    "t0": 213.86,
    "kind": "cards",
    "heading": "Next · Securitisation",
    "cards": [
      {
        "t": 216.26,
        "label": "Shift",
        "body": "Bank packed with home loans",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 220.27,
      "end": 223.27,
      "dur": 3
    }
  },
  {
    "t0": 223.52,
    "kind": "cards",
    "heading": "How Securitisation Works",
    "cards": [
      {
        "t": 225,
        "label": "1 · Bank",
        "body": "Sells performing pool",
        "tone": "teal"
      },
      {
        "t": 229.52,
        "label": "2 · SPE",
        "body": "Bankruptcy-remote entity",
        "tone": "gold"
      },
      {
        "t": 236.42,
        "label": "3 · Tranches",
        "body": "Senior · Mezz · Equity",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 245.7,
    "kind": "cards",
    "heading": "CMO · Principal Queue",
    "cards": [
      {
        "t": 247.28,
        "label": "CMO",
        "body": "Mortgage-backed pool",
        "tone": "teal"
      },
      {
        "t": 254.48,
        "label": "Principal Queue",
        "body": "Tranche 1 repaid first",
        "tone": "gold"
      },
      {
        "t": 260.78,
        "label": "Last Tranche",
        "body": "Waits longest",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 262.4,
    "kind": "list",
    "heading": "RBI Barred from Securitisation",
    "items": [
      {
        "t": 266.3,
        "text": "Re-securitisation & synthetic deals",
        "tone": "coral"
      },
      {
        "t": 272.28,
        "text": "Revolving lines (cards / CC) · Restructured",
        "tone": "coral"
      },
      {
        "t": 279.64,
        "text": "Residual maturity < 365 days",
        "tone": "coral"
      },
      {
        "t": 286.02,
        "text": "Bullet P+I barred · Bullet P only = 10% MRR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 298.62,
    "kind": "cards",
    "heading": "Minimum Retention Requirement (MRR)",
    "cards": [
      {
        "t": 300.8,
        "label": "Skin in the Game",
        "body": "Originator cannot walk away",
        "tone": "gold"
      },
      {
        "t": 307.6,
        "label": "Exam Focus",
        "body": "Slabs tested repeatedly",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 311.7,
    "kind": "cards",
    "heading": "MRR Slabs · Book Value",
    "cards": [
      {
        "t": 312.7,
        "label": "≤ 24 Months",
        "body": "5% of book value",
        "tone": "teal"
      },
      {
        "t": 318.7,
        "label": "> 24m / Bullet P",
        "body": "10% of book value",
        "tone": "coral"
      },
      {
        "t": 330.4,
        "label": "RMBS (Homes)",
        "body": "5% — any maturity",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 336.9,
    "kind": "cards",
    "heading": "RBI Securitisation Directions",
    "cards": [
      {
        "t": 337.2,
        "label": "Same 5% & 10%",
        "body": "Exact MRR slabs apply",
        "tone": "teal"
      },
      {
        "t": 345.32,
        "label": "NBFCs & Others",
        "body": "All regulated originators",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 352.44,
    "kind": "trap",
    "heading": "MRR Exam Trap (Jun 23 – Jun 25)",
    "myth": {
      "t": 352.7,
      "label": "Trap Framing",
      "body": "NBFC home-loan RMBS -> 10%?",
      "strikeAt": 364.3
    },
    "truth": {
      "t": 369.02,
      "label": "Correct Rule",
      "body": "Still 5% MRR (typed, no options)"
    }
  },
  {
    "t0": 379.03,
    "kind": "cards",
    "heading": "Originator Cap & Liquidity Facility",
    "cards": [
      {
        "t": 383.26,
        "label": "Total Cap",
        "body": "≤ 20% of exposures",
        "tone": "gold"
      },
      {
        "t": 388,
        "label": "IO Strip",
        "body": "Surplus interest · Never MRR",
        "tone": "coral"
      },
      {
        "t": 396.4,
        "label": "Liquidity Facility",
        "body": "Timing mismatches only",
        "tone": "teal"
      },
      {
        "t": 402,
        "label": "Drawn > 90 Days",
        "body": "NPA + 100% provision",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 406.28,
    "kind": "cards",
    "heading": "Minimum Holding Period (MHP)",
    "cards": [
      {
        "t": 411.88,
        "label": "≤ 2 Years",
        "body": "3 months",
        "tone": "teal"
      },
      {
        "t": 422.22,
        "label": "> 2 Years",
        "body": "6 months",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 426.3,
      "text": "Counted from CERSAI registration",
      "tone": "teal"
    }
  },
  {
    "t0": 430.78,
    "kind": "calcSum",
    "heading": "Quick Calc 1 · Auto Loans MRR",
    "given": {
      "t": 435.72,
      "text": "₹400 cr · 36-month auto loans"
    },
    "prompt": {
      "t": 439.7,
      "until": 447.24,
      "text": "Minimum MRR = ?"
    },
    "steps": [
      {
        "t": 450.98,
        "text": "36 months > 24 months -> 10% slab",
        "tone": "teal"
      },
      {
        "t": 454.42,
        "text": "₹400 cr × 10% = ₹40 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 440.96,
      "end": 446.96,
      "dur": 6
    }
  },
  {
    "t0": 455.7,
    "kind": "calcSum",
    "heading": "Quick Calc 2 · Housing RMBS MRR",
    "given": {
      "t": 458.28,
      "text": "₹600 cr · 20-year housing loans (RMBS)"
    },
    "prompt": {
      "t": 463.18,
      "until": 471.04,
      "text": "Minimum MRR = ?"
    },
    "steps": [
      {
        "t": 475.28,
        "text": "RMBS exception -> 5% (any tenor)",
        "tone": "teal"
      },
      {
        "t": 479.3,
        "text": "₹600 cr × 5% = ₹30 cr",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 483.6,
      "text": "₹30 cr on ₹600 cr < ₹40 cr on ₹400 cr",
      "tone": "gold"
    },
    "hold": {
      "start": 464.77,
      "end": 470.77,
      "dur": 6
    }
  },
  {
    "t0": 490.06,
    "kind": "cards",
    "heading": "3-Step Securitisation Case",
    "cards": [
      {
        "t": 491,
        "label": "Setup",
        "body": "Filter barred pool first",
        "tone": "gold"
      },
      {
        "t": 501.989,
        "label": "Proposal",
        "body": "₹1,500 cr across 4 pools",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 505.66,
    "kind": "list",
    "heading": "3-Step Case · Four Proposed Pools",
    "items": [
      {
        "t": 505.66,
        "text": "Pool A · ₹450 cr · 30m bullet-principal",
        "tone": "teal"
      },
      {
        "t": 511.24,
        "text": "Pool B · ₹520 cr · 15-yr housing RMBS",
        "tone": "teal"
      },
      {
        "t": 516.98,
        "text": "Pool C · ₹330 cr · 18m commercial vehicles",
        "tone": "teal"
      },
      {
        "t": 522.38,
        "text": "Pool D · ₹200 cr · Credit-card receivables",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 526.86,
    "kind": "calcSum",
    "heading": "Case Step 1 · Eligible Book Value",
    "given": {
      "t": 527.98,
      "text": "Pools: 450 · 520 · 330 · 200 (₹ cr)"
    },
    "prompt": {
      "t": 538.62,
      "until": 552.28,
      "text": "Drop barred pool -> Eligible total = ?"
    },
    "steps": [
      {
        "t": 552.28,
        "text": "Drop Pool D (revolving credit cards)",
        "tone": "coral"
      },
      {
        "t": 562.616,
        "text": "450 + 520 + 330 = ₹1,300 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 540.04,
      "end": 552.04,
      "dur": 12,
      "pauseSign": true
    }
  },
  {
    "t0": 566.08,
    "kind": "calcSum",
    "heading": "Case Step 2 · Total Minimum MRR",
    "given": {
      "t": 567.04,
      "text": "A: 450 (30m bullet) · B: 520 (RMBS) · C: 330 (18m)"
    },
    "prompt": {
      "t": 576.84,
      "until": 586.98,
      "text": "Find MRR % and total MRR (₹ cr)"
    },
    "steps": [
      {
        "t": 592.98,
        "text": "Pool A: 10% × 450 = ₹45 cr",
        "tone": "teal"
      },
      {
        "t": 602.5,
        "text": "Pool B: 5% × 520 = ₹26 cr",
        "tone": "teal"
      },
      {
        "t": 611.34,
        "text": "Pool C: 5% × 330 = ₹16.5 cr",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 617.22,
      "text": "Total MRR = 45 + 26 + 16.5 = ₹87.5 cr",
      "tone": "gold"
    },
    "hold": {
      "start": 578.68,
      "end": 586.68,
      "dur": 8,
      "pauseSign": true
    }
  },
  {
    "t0": 620.88,
    "kind": "calcSum",
    "heading": "Case Step 3 · Remaining Headroom",
    "given": {
      "t": 622.56,
      "text": "Cap = 20% × ₹1,300 cr · MRR = ₹87.5 cr"
    },
    "prompt": {
      "t": 631.94,
      "until": 648.4,
      "text": "Remaining headroom = ?"
    },
    "steps": [
      {
        "t": 652.18,
        "text": "Max exposure = 20% × 1,300 = ₹260 cr",
        "tone": "teal"
      },
      {
        "t": 656.16,
        "text": "Headroom = 260 − 87.5 = ₹172.5 cr",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 662.96,
      "text": "Missing Pool D throws off every figure",
      "tone": "coral"
    },
    "hold": {
      "start": 633.12,
      "end": 648.12,
      "dur": 15,
      "pauseSign": true
    }
  },
  {
    "t0": 667.68,
    "kind": "question",
    "heading": "Quick Check · Tractor Pool MRR",
    "question": "₹200 cr of 18-month tractor loans.",
    "questionAt": 673.22,
    "question2": "What is the minimum MRR?",
    "question2At": 676.84,
    "revealAt": 683.92,
    "answer": "₹10 cr (5% · ≤ 24 months)",
    "hold": {
      "start": 677.68,
      "end": 683.68,
      "dur": 6
    }
  },
  {
    "t0": 688.86,
    "kind": "question",
    "heading": "Quick Check · MHP Tenor",
    "question": "MHP for a 3-year loan before assignment?",
    "questionAt": 690.46,
    "revealAt": 698.58,
    "answer": "6 months (> 2 years tenor)",
    "hold": {
      "start": 694.32,
      "end": 698.32,
      "dur": 4
    }
  },
  {
    "t0": 699.68,
    "kind": "cards",
    "heading": "Securitisation Rules Together",
    "cards": [
      {
        "t": 703.14,
        "label": "MRR",
        "body": "5% (≤24m/RMBS) · 10% (>24m)",
        "tone": "gold"
      },
      {
        "t": 713.92,
        "label": "Cap",
        "body": "Originator ≤ 20%",
        "tone": "coral"
      },
      {
        "t": 715.56,
        "label": "MHP",
        "body": "3 months / 6 months",
        "tone": "teal"
      }
    ]
  }
];
