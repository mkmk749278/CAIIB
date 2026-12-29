window.B10_CHAPTERS = window.B10_CHAPTERS || {};
window.B10_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Measuring Credit Risk",
    "cards": [
      {
        "t": 0.25,
        "label": "Credit Desk",
        "body": "Largest slice of bank risk",
        "tone": "gold",
        "highlightAt": 4.1
      }
    ]
  },
  {
    "t0": 9.02,
    "kind": "calcSum",
    "heading": "Last Class · VaR Check",
    "given": {
      "t": 9.27,
      "text": "₹50 cr bonds · 1% daily vol · 99% (z = 2.33)"
    },
    "prompt": {
      "t": 18.66,
      "until": 33.32,
      "text": "1-day VaR = ?   ·   4-day VaR = ?"
    },
    "steps": [
      {
        "t": 34.64,
        "text": "1-day: 50 × 1% × 2.33 = ₹1.165 cr",
        "tone": "teal"
      },
      {
        "t": 40.58,
        "text": "4-day: 1.165 × √4 = ₹2.33 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 21.14,
      "end": 33.14,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 47.264,
    "kind": "question",
    "heading": "Basel Bridge · Foundation IRB",
    "question": "Under Foundation IRB, who supplies LGD?",
    "questionAt": 47.51,
    "revealAt": 61.92,
    "answer": "Regulator (bank estimates PD only)",
    "hold": {
      "start": 57.49,
      "end": 61.49,
      "dur": 4.0
    }
  },
  {
    "t0": 68.04,
    "kind": "cards",
    "heading": "Tonight's High-Weight Topics",
    "cards": [
      {
        "t": 68.29,
        "label": "1 · Numbers",
        "body": "Expected Loss sums",
        "tone": "gold",
        "highlightAt": 70.24
      },
      {
        "t": 72.24,
        "label": "2 · Score",
        "body": "Altman's Z-Score",
        "tone": "teal"
      },
      {
        "t": 73.64,
        "label": "3 · Models",
        "body": "CreditMetrics & KMV",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 78.14,
      "text": "Governance -> Expected Loss -> Scoring",
      "text2": "Keep a pen handy for the second half",
      "text2At": 87.42,
      "tone": "teal"
    }
  },
  {
    "t0": 88.52,
    "kind": "cards",
    "heading": "Two ₹20 Cr Loans · Monday Morning",
    "cards": [
      {
        "t": 88.77,
        "label": "Hosur Precision",
        "body": "₹20 cr · 1% default",
        "tone": "teal",
        "highlightAt": 94.36
      },
      {
        "t": 98.44,
        "label": "Krishnapatnam Infra",
        "body": "₹20 cr · 5% default",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 101.74,
      "text": "Same ₹20 cr · very different EL",
      "text2": "Cover average loss: Capital or Pricing?",
      "text2At": 109.26,
      "tone": "gold"
    },
    "hold": {
      "start": 111.95,
      "end": 115.95,
      "dur": 4.0
    }
  },
  {
    "t0": 116.28,
    "kind": "trap",
    "heading": "What Is Credit Risk?",
    "myth": {
      "t": 116.53,
      "label": "Incomplete View",
      "body": "Credit risk lives only inside loans",
      "strikeAt": 133.22,
      "body2": "Only default counts — wrong!",
      "body2At": 127.95
    },
    "truth": {
      "t": 125.82,
      "label": "Full Scope",
      "body": "Loss when credit quality deteriorates",
      "body2": "RBI Guidance Note lists 5 sources",
      "body2At": 137.74
    }
  },
  {
    "t0": 141.44,
    "kind": "list",
    "heading": "Five Sources of Credit Risk (RBI)",
    "items": [
      {
        "t": 141.69,
        "text": "1. Direct lending   ·   2. Non-fund (BG & LC)",
        "tone": "teal"
      },
      {
        "t": 151.46,
        "text": "3. Treasury counterparty default",
        "tone": "gold"
      },
      {
        "t": 155.46,
        "text": "4. Securities settlement failure",
        "tone": "gold"
      },
      {
        "t": 158.98,
        "text": "5. Cross-border FX transfer curb",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 163.94,
    "kind": "cards",
    "heading": "Two Components of Credit Risk",
    "cards": [
      {
        "t": 164.19,
        "label": "1 · Default Risk",
        "body": "Unable to pay",
        "tone": "coral",
        "highlightAt": 167.34
      },
      {
        "t": 175.46,
        "label": "Early Signal",
        "body": "40d overdue",
        "tone": "gold"
      },
      {
        "t": 187.4,
        "label": "Branch Action",
        "body": "Flag before NPA",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 192.12,
      "text": "Flag before NPA",
      "tone": "teal"
    }
  },
  {
    "t0": 199.8,
    "kind": "trap",
    "heading": "Exam Trap · Repayment Delays (Jun 2026)",
    "myth": {
      "t": 200.05,
      "label": "Common Slip",
      "body": "Tagging overdue loans as liquidity / ops",
      "strikeAt": 217.3
    },
    "truth": {
      "t": 207.76,
      "label": "Jun 2026 Rule",
      "body": "Delayed instalments -> Credit Risk",
      "body2": "Component 2: Downgrade / credit-spread risk",
      "body2At": 224.46
    }
  },
  {
    "t0": 232.96,
    "kind": "cards",
    "heading": "RBI Credit Risk Framework",
    "cards": [
      {
        "t": 233.21,
        "label": "Mandate",
        "body": "Oct 2002 Guidance Note",
        "tone": "gold",
        "highlightAt": 245.52
      },
      {
        "t": 250.08,
        "label": "4 Stages",
        "body": "ID · Measure · Control · Mitigate",
        "tone": "teal"
      },
      {
        "t": 256.52,
        "label": "3 Blocks",
        "body": "Policy · Org · Operations",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 263.34,
    "kind": "cards",
    "heading": "Governance Pyramid · Tiers 1 & 2",
    "cards": [
      {
        "t": 263.59,
        "label": "Tier 1 · Board",
        "body": "Apex of governance",
        "body2": "Strategy · Appetite · Limits",
        "body2At": 275.16,
        "tone": "gold",
        "highlightAt": 268.6
      },
      {
        "t": 284.68,
        "label": "Tier 2 · RMCB",
        "body": "Board risk committee",
        "body2": "Non-exec majority",
        "body2At": 291.6,
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 295.72,
      "text": "Meets quarterly · Quorum of 3",
      "text2": "Chaired by Independent Director (integrated risk)",
      "text2At": 298.64,
      "tone": "gold"
    }
  },
  {
    "t0": 307.18,
    "kind": "cards",
    "heading": "Tier 3 · Executive CRMC",
    "cards": [
      {
        "t": 307.5,
        "label": "Headed By",
        "body": "Chairman / CEO / ED",
        "tone": "gold"
      },
      {
        "t": 314.0,
        "label": "Members",
        "body": "Credit · Treasury · CRMD",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 321.74,
    "kind": "question",
    "heading": "Tier 3 · CRMC Governance Trap",
    "question": "Who sets prudential limits on large exposures?",
    "questionAt": 322.0,
    "options": [
      {
        "t": 327.98,
        "text": "Credit Department",
        "correct": false
      },
      {
        "t": 329.1,
        "text": "CRMC (Executive Committee)",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 334.38,
    "answer": "CRMC — never Credit Department",
    "answer2": "Sets limits, ratings & sanction delegation",
    "answer2At": 338.52,
    "hold": {
      "start": 329.98,
      "end": 333.98,
      "dur": 4.0
    }
  },
  {
    "t0": 347.58,
    "kind": "cards",
    "heading": "One-Letter Anchor · CRMC vs CRMD",
    "cards": [
      {
        "t": 347.83,
        "label": "CRMC (Committee)",
        "body": "Sets prudential limits",
        "tone": "gold",
        "highlightAt": 358.32
      },
      {
        "t": 364.32,
        "label": "CRMD (Department)",
        "body": "Measures & enforces independently",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 374.96,
    "kind": "cards",
    "heading": "CRO Independence (RBI 2025 Rules)",
    "cards": [
      {
        "t": 375.21,
        "label": "CRO Role",
        "body": "Fixed tenure · Zero targets",
        "tone": "gold",
        "highlightAt": 385.58
      },
      {
        "t": 391.8,
        "label": "Reporting",
        "body": "MD/CEO or RMCB",
        "body2": "Quarterly RMCB w/o MD",
        "body2At": 398.5,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 405.02,
    "kind": "question",
    "heading": "Governance Check 1 · Guarantee",
    "question": "Governance Check 1 · Guarantee — Listen closely",
    "questionAt": 405.27,
    "revealAt": 417.44,
    "answer": "Yes — if crystallised & unpaid",
    "hold": {
      "start": 413.22,
      "end": 417.22,
      "dur": 4.0
    },
    "question2": "Does a performance guarantee carry credit risk?",
    "question2At": 408.55
  },
  {
    "t0": 421.92,
    "kind": "question",
    "heading": "Governance Check 2 · Downgrade",
    "question": "Bond drops on rating downgrade, no default.",
    "questionAt": 422.17,
    "question2": "Which credit-risk component?",
    "question2At": 427.52,
    "revealAt": 433.8,
    "answer": "Downgrade / credit-spread risk",
    "hold": {
      "start": 429.59,
      "end": 433.59,
      "dur": 4.0
    }
  },
  {
    "t0": 436.28,
    "kind": "question",
    "heading": "Governance Check 3 · Dual Hatting",
    "question": "Can the CRO also serve as CFO or Head of Audit?",
    "questionAt": 436.53,
    "revealAt": 447.16,
    "answer": "No",
    "answer2": "No — RBI prohibits CRO dual hatting",
    "answer2At": 448.96,
    "hold": {
      "start": 442.95,
      "end": 446.95,
      "dur": 4.0
    }
  },
  {
    "t0": 451.94,
    "kind": "cards",
    "heading": "Governance Recap · Top to Bottom",
    "cards": [
      {
        "t": 452.19,
        "label": "1 · Board",
        "body": "Sets risk appetite",
        "tone": "gold",
        "highlightAt": 461.34
      },
      {
        "t": 463.12,
        "label": "2 · RMCB",
        "body": "Coordinates risk",
        "tone": "teal"
      },
      {
        "t": 465.12,
        "label": "3 · CRMC",
        "body": "Sets prudential limits",
        "tone": "gold"
      },
      {
        "t": 467.88,
        "label": "4 · CRMD / CRO",
        "body": "Enforces · No dual hat",
        "tone": "coral"
      }
    ]
  }
];
