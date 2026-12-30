window.DR_CHAPTERS = window.DR_CHAPTERS || {};
window.DR_CHAPTERS[5] = [
  {
    "t0": 697.1,
    "kind": "cards",
    "heading": "Table 9 · Small Finance Bank",
    "cards": [
      {
        "t": 697.1,
        "label": "Visitor",
        "body": "Small Finance Bank",
        "tone": "teal"
      },
      {
        "t": 706.5,
        "label": "Old Rule",
        "body": "Used to be 75% PSL",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 698.7,
        "text": "Table 9: Annual plan",
        "tone": "gold"
      },
      {
        "t": 708.1,
        "text": "SFB PSL target today?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 713.5,
    "kind": "question",
    "heading": "Table 9 · SFB PSL",
    "question": "Was 75%. SFB PSL target today?",
    "hold": {
      "start": 716.33,
      "end": 722.33,
      "dur": 6.0
    },
    "subPrompt": {
      "t": 714.8,
      "text": "Pause & answer"
    }
  },
  {
    "t0": 722.6,
    "kind": "cards",
    "heading": "SFB PSL Target",
    "cards": [
      {
        "t": 722.6,
        "label": "Today",
        "body": "60% of ANBC",
        "tone": "teal"
      },
      {
        "t": 723.0,
        "label": "Old Rule",
        "body": "Was 75%",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 723.44,
    "kind": "question",
    "heading": "Payments Bank Scope",
    "question": "Loan, credit card, or savings account?",
    "hold": {
      "start": 732.65,
      "end": 739.65,
      "dur": 7.0
    },
    "subPrompt": {
      "t": 724.94,
      "text": "Pause & answer"
    },
    "foots": [
      {
        "t": 726.4,
        "text": "Allowed for Payments Bank?",
        "tone": "gold"
      },
      {
        "t": 728.9,
        "text": "Loan, card, or savings?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 739.86,
    "kind": "cards",
    "heading": "Payments Bank & Capital",
    "cards": [
      {
        "t": 739.86,
        "label": "Savings Only",
        "body": "Max ₹2 lakh / customer",
        "tone": "teal"
      },
      {
        "t": 747.54,
        "label": "Both Banks",
        "body": "15% CRAR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 750.26,
    "kind": "question",
    "heading": "School Loan PSL Cap",
    "question": "₹7 cr school building loan. PSL today?",
    "hold": {
      "start": 760.81,
      "end": 765.81,
      "dur": 5.0
    },
    "subPrompt": {
      "t": 751.76,
      "text": "Pause & answer"
    },
    "foots": [
      {
        "t": 752.9,
        "text": "₹7 cr school loan request",
        "tone": "gold"
      },
      {
        "t": 756.2,
        "text": "Qualifies under PSL?",
        "tone": "teal"
      },
      {
        "t": 758.6,
        "text": "Old cap was ₹5 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 766.005,
    "kind": "cards",
    "heading": "Answer · Yes (₹8 cr Cap)",
    "cards": [
      {
        "t": 766.005,
        "label": "Today",
        "body": "Limit raised to ₹8 cr",
        "tone": "teal"
      },
      {
        "t": 767.205,
        "label": "Old Limit",
        "body": "Was ₹5 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 769.22,
    "kind": "list",
    "heading": "Table 10 · Three Metrics",
    "items": [
      {
        "t": 769.22,
        "text": "1. RAROC (% return)",
        "tone": "gold"
      },
      {
        "t": 779.62,
        "text": "2. RAPM (dealer profit)",
        "tone": "teal"
      },
      {
        "t": 780.94,
        "text": "3. EVA (rupee value)",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 771.9,
        "text": "Last loan before midnight",
        "tone": "gold"
      },
      {
        "t": 782.1,
        "text": "Start with RAROC",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 783.98,
    "kind": "cards",
    "heading": "RAROC Sum · Loan Inputs",
    "cards": [
      {
        "t": 783.98,
        "label": "Loan & Cash",
        "body": "₹100 cr · Rev ₹11 · Cost ₹8",
        "tone": "gold"
      },
      {
        "t": 791.5,
        "label": "Risk & Cap",
        "body": "PD 2% · LGD 50% · Cap ₹10",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 786.4,
        "text": "Rev ₹11 cr · Cost ₹8 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 796.5,
    "kind": "question",
    "heading": "RAROC Sum · ₹100 cr Loan",
    "question": "Rev ₹11, Cost ₹8, PD 2%, LGD 50%, Cap ₹10. RAROC?",
    "hold": {
      "start": 799.57,
      "end": 834.57,
      "dur": 35.0
    },
    "subPrompt": {
      "t": 797.5,
      "text": "Pause & compute"
    },
    "foots": [
      {
        "t": 797.8,
        "text": "What is the RAROC?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 808.5,
    "kind": "question",
    "heading": "RAROC Sum · Step 1",
    "question": "Find EL = PD × LGD × Exposure first",
    "hold": {
      "start": 799.57,
      "end": 834.57,
      "dur": 35.0
    },
    "subPrompt": {
      "t": 809.5,
      "text": "Keep computing"
    }
  },
  {
    "t0": 820.5,
    "kind": "question",
    "heading": "RAROC Sum · Step 2",
    "question": "RAROC = (Rev − Cost − EL) ÷ Capital",
    "hold": {
      "start": 799.57,
      "end": 834.57,
      "dur": 35.0
    },
    "subPrompt": {
      "t": 821.5,
      "text": "Final seconds"
    }
  },
  {
    "t0": 834.86,
    "kind": "cards",
    "heading": "Step 1 · Expected Loss",
    "cards": [
      {
        "t": 834.86,
        "label": "Formula",
        "body": "PD × LGD × Exposure",
        "tone": "gold"
      },
      {
        "t": 837.8,
        "label": "EL",
        "body": "2% × 50% × 100 = ₹1 cr",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 841.552,
    "kind": "cards",
    "heading": "Step 2 · RAROC = 20%",
    "cards": [
      {
        "t": 841.552,
        "label": "Net Return",
        "body": "11 − 8 − 1 = ₹2 cr",
        "tone": "teal"
      },
      {
        "t": 845.48,
        "label": "RAROC",
        "body": "2 ÷ 10 = 20%",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 848.18,
    "kind": "question",
    "heading": "Hurdle Rate · 15%",
    "question": "RAROC 20% vs hurdle 15%. Approve?",
    "hold": {
      "start": 852.49,
      "end": 856.49,
      "dur": 4.0
    },
    "subPrompt": {
      "t": 849.68,
      "text": "Pause & answer"
    },
    "foots": [
      {
        "t": 850.8,
        "text": "So, yes or no?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 856.76,
    "kind": "cards",
    "heading": "Approved · Venkat Signs",
    "cards": [
      {
        "t": 856.76,
        "label": "Decision",
        "body": "Yes · 20% ≥ 15%",
        "tone": "teal"
      },
      {
        "t": 859.12,
        "label": "RAPM & EVA",
        "body": "EVA = PAT − Capital cost",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 861.4,
        "text": "RAPM: dealer risk-adjusted",
        "tone": "gold"
      },
      {
        "t": 864.9,
        "text": "EVA: measured in ₹",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 872.76,
    "kind": "question",
    "heading": "Profit vs Negative EVA",
    "question": "Can a profitable branch have EVA < 0?",
    "hold": {
      "start": 877.02,
      "end": 882.02,
      "dur": 5.0
    },
    "subPrompt": {
      "t": 874.26,
      "text": "Pause & answer"
    }
  },
  {
    "t0": 882.02,
    "kind": "cards",
    "heading": "Answer · Yes",
    "cards": [
      {
        "t": 882.02,
        "label": "Why",
        "body": "PAT < cost of capital",
        "tone": "coral"
      },
      {
        "t": 883.52,
        "label": "Unit",
        "body": "EVA is in rupees",
        "tone": "teal"
      }
    ]
  }
];
