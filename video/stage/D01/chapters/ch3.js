window.D01_CHAPTERS = window.D01_CHAPTERS || {};
window.D01_CHAPTERS[3] = [
  {
    "t0": 825.26,
    "kind": "question",
    "heading": "Trap 1 of 6 · Overdue FD",
    "question": "A fixed deposit matured last month & is unpaid. Which schedule?",
    "hold": {
      "start": 834.024,
      "end": 837.024,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 830.0,
      "text": "Not Other Liabilities!"
    }
  },
  {
    "t0": 837.26,
    "kind": "cards",
    "heading": "Answer · Trap 1",
    "cards": [
      {
        "t": 837.26,
        "label": "Trap",
        "big": "Not Sch 5",
        "sub": "Tempting wrong pick",
        "tone": "coral"
      },
      {
        "t": 842.04,
        "label": "Correct",
        "big": "Sch 3 Demand",
        "sub": "Payable on demand",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 851.38,
    "kind": "question",
    "heading": "Trap 2 of 6 · Accrued Interest",
    "question": "Interest accrued on FD (not yet due): does it sit in Sch 3?",
    "hold": {
      "start": 857.724,
      "end": 861.724,
      "dur": 4.0
    },
    "subPrompt": {
      "t": 856.5,
      "text": "Paid vs accrued"
    }
  },
  {
    "t0": 861.96,
    "kind": "cards",
    "heading": "Answer · Trap 2 (Mirror Pair)",
    "cards": [
      {
        "t": 861.96,
        "label": "Payable",
        "big": "Sch 5 Liab",
        "sub": "Not yet due on FD",
        "tone": "coral"
      },
      {
        "t": 870.08,
        "label": "Receivable",
        "big": "Sch 11 Asset",
        "sub": "Earned, not received",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 862.6,
      "text": "Excluded from Deposits",
      "tone": "coral"
    }
  },
  {
    "t0": 879.88,
    "kind": "question",
    "heading": "Trap 3 of 6 · Refinance & Repo",
    "question": "Where do NABARD / EXIM refinance or RBI repo borrowings go?",
    "hold": {
      "start": 885.284,
      "end": 889.284,
      "dur": 4.0
    },
    "subPrompt": {
      "t": 882.0,
      "text": "Loans stay full in Sch 9"
    }
  },
  {
    "t0": 889.57,
    "kind": "cards",
    "heading": "Answer · Trap 3",
    "cards": [
      {
        "t": 889.57,
        "label": "Refinance",
        "big": "Sch 4 Borrow",
        "sub": "Never Deposits (Sch 3)",
        "tone": "teal"
      },
      {
        "t": 894.5,
        "label": "Loans",
        "big": "Full in Sch 9",
        "sub": "Never netted down",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 898.68,
    "kind": "question",
    "heading": "Trap 4 of 6 · Bills, I/O & Std Prov",
    "question": "Where do bills payable, net credit I/O & Std Asset prov. sit?",
    "hold": {
      "start": 906.384,
      "end": 909.384,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 902.5,
      "text": "Never netted from Sch 9"
    }
  },
  {
    "t0": 909.6,
    "kind": "cards",
    "heading": "Answer · Trap 4",
    "cards": [
      {
        "t": 909.6,
        "label": "All 3 Sit In",
        "big": "Sch 5 Liab",
        "sub": "Never net Std Asset prov",
        "tone": "teal"
      },
      {
        "t": 917.52,
        "label": "Netted I/O",
        "big": "Cr=5 · Dr=11",
        "sub": "Single netted balance",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 922.9,
    "kind": "cards",
    "heading": "Inter-Office Netting",
    "cards": [
      {
        "t": 922.9,
        "label": "Net Cr",
        "big": "Sch 5 Liab",
        "sub": "Bank owes money",
        "tone": "teal"
      },
      {
        "t": 927.2,
        "label": "Net Dr",
        "big": "Sch 11 Asset",
        "sub": "Money is due to bank",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 931.88,
    "kind": "cards",
    "heading": "Future Rule · Not in Force",
    "cards": [
      {
        "t": 931.88,
        "label": "Effective",
        "big": "1 Apr 2027",
        "sub": "ECL Stages 1 & 2",
        "tone": "coral"
      },
      {
        "t": 936.7,
        "label": "Renames",
        "big": "Std Asset Prov",
        "sub": "Issued, not yet active",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 945.46,
    "kind": "cards",
    "heading": "Exam Cut-Off Rule",
    "cards": [
      {
        "t": 945.46,
        "label": "Stage 1 / 2",
        "big": "Healthy / Stress",
        "sub": "Future ECL labels",
        "tone": "teal"
      },
      {
        "t": 949.6,
        "label": "31 Dec 2026",
        "big": "Today's Name",
        "sub": "Use in May/Jun 2027",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 958.34,
    "kind": "question",
    "heading": "Trap 5 of 6 · Corporate Debentures",
    "question": "Bank buys corporate debentures. Advances or Investments?",
    "hold": {
      "start": 965.144,
      "end": 968.144,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 961.8,
      "text": "Think instrument type"
    }
  },
  {
    "t0": 968.48,
    "kind": "cards",
    "heading": "Answer · Trap 5",
    "cards": [
      {
        "t": 968.48,
        "label": "Debentures",
        "big": "Sch 8 Invest.",
        "sub": "Never Advances (Sch 9)",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 969.8,
      "text": "Never Sch 9 Advances",
      "tone": "coral"
    }
  },
  {
    "t0": 975.82,
    "kind": "cards",
    "heading": "Trap 6 · Security Types (Sch 9)",
    "cards": [
      {
        "t": 975.82,
        "label": "3 Buckets",
        "big": "Tangible · Guar",
        "sub": "Or Unsecured",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 985.02,
    "kind": "question",
    "heading": "Trap 6 of 6 · Licences Pledged",
    "question": "Borrower pledges project rights/licences. Secured or unsecured?",
    "hold": {
      "start": 991.284,
      "end": 995.284,
      "dur": 4.0
    },
    "subPrompt": {
      "t": 988.2,
      "text": "Can you touch a licence?"
    }
  },
  {
    "t0": 995.56,
    "kind": "cards",
    "heading": "Answer · Trap 6 & Staff Loans",
    "cards": [
      {
        "t": 995.56,
        "label": "Licences",
        "big": "Unsecured",
        "sub": "Not tangible security",
        "tone": "coral"
      },
      {
        "t": 1004.12,
        "label": "Staff Loans",
        "big": "Int=9 · No=11",
        "sub": "Interest-bearing in Sch 9",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1012.44,
    "kind": "cards",
    "heading": "Credit Card Dues",
    "cards": [
      {
        "t": 1012.44,
        "label": "Classify",
        "big": "Sch 9 Advances",
        "sub": "Unsecured loan, not Sch 11",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 1022.7,
      "text": "Asked in June 2023",
      "tone": "gold"
    }
  },
  {
    "t0": 1027.44,
    "kind": "question",
    "heading": "Quick Pair 1",
    "question": "Where do an overdue FD and NABARD refinance go?",
    "hold": {
      "start": 1034.484,
      "end": 1039.484,
      "dur": 5.0
    },
    "subPrompt": {
      "t": 1031.0,
      "text": "Recall Trap 1 & Trap 3"
    }
  },
  {
    "t0": 1039.7,
    "kind": "cards",
    "heading": "Answer · Quick Pair 1",
    "cards": [
      {
        "t": 1039.7,
        "label": "Overdue FD",
        "big": "Sch 3 Demand",
        "sub": "Payable on demand",
        "tone": "teal"
      },
      {
        "t": 1043.0,
        "label": "NABARD",
        "big": "Sch 4 Borrow",
        "sub": "Not Deposits",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1046.66,
    "kind": "question",
    "heading": "Quick Pair 2",
    "question": "Where do corp debentures & net debit I/O go?",
    "hold": {
      "start": 1052.114,
      "end": 1057.114,
      "dur": 5.0
    },
    "subPrompt": {
      "t": 1049.2,
      "text": "Recall Trap 4 & Trap 5"
    }
  },
  {
    "t0": 1057.3,
    "kind": "cards",
    "heading": "Answer · Quick Pair 2",
    "cards": [
      {
        "t": 1057.3,
        "label": "Debentures",
        "big": "Sch 8 Invest.",
        "sub": "Instrument rule",
        "tone": "teal"
      },
      {
        "t": 1061.0,
        "label": "Net Dr I/O",
        "big": "Sch 11 Asset",
        "sub": "Money due to bank",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1065.64,
      "text": "Ask what it legally is",
      "tone": "coral"
    }
  }
];
