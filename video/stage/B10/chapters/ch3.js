window.B10_CHAPTERS = window.B10_CHAPTERS || {};
window.B10_CHAPTERS[3] = [
  {
    "t0": 730.484,
    "kind": "question",
    "heading": "Warm-Up · Sector Models",
    "question": "Warm-Up · Sector Models — Listen closely",
    "questionAt": 730.73,
    "revealAt": 744.564,
    "answer": "No — separate segment-wise models",
    "answer2": "Now: Hosur & Krishnapatnam numbers",
    "answer2At": 752.044,
    "hold": {
      "start": 740.284,
      "end": 744.284,
      "dur": 4.0
    },
    "question2": "Same rating model for steel & real estate?",
    "question2At": 733.55
  },
  {
    "t0": 755.404,
    "kind": "trap",
    "heading": "Single Biggest Exam Trap · EL vs UL",
    "myth": {
      "t": 755.65,
      "label": "Exam Trap",
      "body": "Bank capital covers Expected Loss",
      "strikeAt": 772.224
    },
    "truth": {
      "t": 766.244,
      "label": "Golden Split",
      "body": "Expected Loss -> Pricing & Provisions",
      "body2": "Unexpected Loss (tail) -> Bank Capital",
      "body2At": 783.164
    }
  },
  {
    "t0": 788.344,
    "kind": "cards",
    "heading": "Core Formula · EL = PD × LGD × EAD",
    "cards": [
      {
        "t": 788.59,
        "label": "PD",
        "body": "Probability of Default",
        "body2": "1-yr default likelihood",
        "body2At": 801.864,
        "tone": "teal",
        "highlightAt": 794.404
      },
      {
        "t": 806.0,
        "label": "LGD",
        "body": "1 − Recovery Rate",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 811.48,
    "kind": "cards",
    "heading": "EL Exam Traps · Jun 23 & Jun 26",
    "cards": [
      {
        "t": 811.8,
        "label": "Exam Regular",
        "body": "Jun 2023 & Jun 2026",
        "tone": "teal"
      },
      {
        "t": 821.6,
        "label": "Slip 1",
        "body": "Use 1 − Recovery",
        "tone": "coral"
      },
      {
        "t": 828.0,
        "label": "Slip 2",
        "body": "Crore vs Lakh",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 833.26,
    "kind": "cards",
    "heading": "EAD · Exposure at Default",
    "cards": [
      {
        "t": 833.6,
        "label": "On-Balance",
        "body": "Drawn balance",
        "tone": "teal"
      },
      {
        "t": 838.0,
        "label": "Off-Balance",
        "body": "+ Undrawn × CCF",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 843.624,
    "kind": "calcSum",
    "heading": "Worked Comparison · ₹20 Cr Loans",
    "given": {
      "t": 843.87,
      "text": "Hosur: ₹20 cr · 1% PD · 40% LGD   |   Krishnapatnam: 5% · 60%"
    },
    "steps": [
      {
        "t": 856.765,
        "text": "Hosur: 20 × 1% × 40% = ₹0.08 cr (₹8 lakh)",
        "tone": "teal"
      },
      {
        "t": 860.004,
        "text": "Krishnapatnam: ₹20 cr · 5% · 60%",
        "text2": "Press: 20 × 5% × 60%",
        "text2At": 865.964,
        "tone": "coral"
      },
      {
        "t": 872.244,
        "text": "Krishnapatnam = ₹0.60 cr (₹60 lakh · 7.5×)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 882.004,
    "kind": "calcSum",
    "heading": "Recovery-Rate Trap Sum",
    "given": {
      "t": 882.25,
      "text": "EAD = ₹50 cr · PD = 2% · Recovery = 65%"
    },
    "prompt": {
      "t": 890.044,
      "until": 901.724,
      "text": "Expected Loss = ?"
    },
    "steps": [
      {
        "t": 911.044,
        "text": "LGD = 100% − 65% = 35%",
        "tone": "teal"
      },
      {
        "t": 901.724,
        "text": "EL = 50 × 2% × 35% = ₹0.35 cr (₹35 lakh)",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 913.384,
      "text": "Landed on 65 lakh? That's the recovery trap!",
      "text2": "Always subtract recovery from 100% first",
      "text2At": 917.804,
      "tone": "coral"
    },
    "hold": {
      "start": 891.524,
      "end": 901.524,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 921.524,
    "kind": "calcSum",
    "heading": "Portfolio Expected Loss",
    "given": {
      "t": 921.77,
      "text": "Individual ELs: ₹0.24 cr + ₹0.45 cr + ₹0.36 cr"
    },
    "steps": [
      {
        "t": 934.344,
        "text": "0.24 + 0.45 + 0.36 = ₹1.05 cr",
        "tone": "gold"
      },
      {
        "t": 941.4,
        "text": "Simple sum for EL · Correlation = UL only",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 951.884,
    "kind": "cards",
    "heading": "Branch Case · Krishna Polymers Ltd",
    "cards": [
      {
        "t": 952.2,
        "label": "Borrower",
        "body": "3 branch facilities",
        "tone": "teal"
      },
      {
        "t": 959.5,
        "label": "Method",
        "body": "EAD & LGD -> Expected Loss",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 964.94,
    "kind": "cards",
    "heading": "Branch Case · Krishna Polymers Ltd",
    "cards": [
      {
        "t": 965.3,
        "label": "Term Loan",
        "body": "Fully drawn",
        "tone": "teal"
      },
      {
        "t": 969.224,
        "label": "Cash Credit",
        "body": "Drawn + undrawn × CCF",
        "tone": "gold"
      },
      {
        "t": 972.444,
        "label": "Guarantee",
        "body": "Face × CCF",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 976.084,
      "text": "One facility at a time",
      "tone": "gold"
    }
  },
  {
    "t0": 976.844,
    "kind": "calcSum",
    "heading": "Case Step 1 · Term-Loan EL",
    "given": {
      "t": 977.09,
      "text": "Term Loan: ₹40 cr drawn · PD 2% · LGD 40%"
    },
    "prompt": {
      "t": 986.824,
      "until": 998.744,
      "text": "Term-Loan EL = ?"
    },
    "steps": [
      {
        "t": 1000.444,
        "text": "40 × 2% × 40% = ₹0.32 cr (₹32 lakh)",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 990.474,
      "end": 998.474,
      "dur": 8.0
    }
  },
  {
    "t0": 1002.564,
    "kind": "calcSum",
    "heading": "Case Step 2 · Cash-Credit EAD & EL",
    "given": {
      "t": 1002.81,
      "text": "CC: ₹15 cr drawn + ₹25 cr undrawn (20% CCF)"
    },
    "prompt": {
      "t": 1004.044,
      "until": 1020.644,
      "text": "Step 2a: Cash-Credit EAD = ?"
    },
    "steps": [
      {
        "t": 1024.664,
        "text": "EAD = 15 + (25 × 20%) = ₹20 cr",
        "tone": "teal"
      },
      {
        "t": 1032.804,
        "text": "Now EL: ₹20 cr × 2% × 40% = ?",
        "tone": "coral"
      },
      {
        "t": 1041.964,
        "text": "CC EL = ₹0.16 cr (₹16 lakh)",
        "tone": "gold"
      }
    ],
    "hold": [
      {
        "start": 1012.154,
        "end": 1020.154,
        "dur": 8.0
      },
      {
        "start": 1033.864,
        "end": 1039.864,
        "dur": 6.0
      }
    ]
  },
  {
    "t0": 1044.004,
    "kind": "calcSum",
    "heading": "Case Step 3 · Guarantee EAD & EL",
    "given": {
      "t": 1044.25,
      "text": "Guarantee: ₹30 cr face · 50% CCF · 50% Rec"
    },
    "prompt": {
      "t": 1050.684,
      "until": 1057.664,
      "text": "Step 3a: Guarantee EAD = ?"
    },
    "steps": [
      {
        "t": 1057.664,
        "text": "EAD = 30 × 50% = ₹15 cr",
        "tone": "teal"
      },
      {
        "t": 1062.004,
        "text": "EL: ₹15 cr × 2% × 50% = ?",
        "tone": "coral"
      },
      {
        "t": 1080.124,
        "text": "Guarantee EL = ₹0.15 cr (₹15 lakh)",
        "tone": "gold"
      }
    ],
    "hold": [
      {
        "start": 1051.334,
        "end": 1057.334,
        "dur": 6.0
      },
      {
        "start": 1070.084,
        "end": 1078.084,
        "dur": 8.0
      }
    ]
  },
  {
    "t0": 1082.084,
    "kind": "calcSum",
    "heading": "Case Step 4 · Total Expected Loss",
    "given": {
      "t": 1082.33,
      "text": "Term ₹32L + Cash Credit ₹16L + Guarantee ₹15L"
    },
    "prompt": {
      "t": 1089.824,
      "until": 1097.224,
      "text": "Krishna Polymers Total EL = ?"
    },
    "steps": [
      {
        "t": 1099.324,
        "text": "Total EL = ₹0.63 cr (₹63 lakh)",
        "tone": "gold"
      },
      {
        "t": 1105.0,
        "text": "Compute facility EAD via CCF first",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1091.104,
      "end": 1097.104,
      "dur": 6.0
    }
  },
  {
    "t0": 1114.624,
    "kind": "cards",
    "heading": "Pricing, Borrower Protection & RAROC",
    "cards": [
      {
        "t": 1114.87,
        "label": "Credit Spread",
        "body": "Rating · EL · Collateral",
        "tone": "teal",
        "highlightAt": 1120.444
      },
      {
        "t": 1126.0,
        "label": "Protection Rule",
        "body": "No hike on market costs",
        "body2": "Hike only on risk review",
        "body2At": 1134.5,
        "tone": "coral"
      },
      {
        "t": 1142.784,
        "label": "RAROC",
        "body": "Prices UL vs hurdle rate",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1155.244,
    "kind": "cards",
    "heading": "Regulatory Timeline · ECL & Basel III",
    "cards": [
      {
        "t": 1155.49,
        "label": "Issued",
        "body": "27 Apr 2026 (ECL + Basel III)",
        "tone": "teal",
        "highlightAt": 1158.624
      },
      {
        "t": 1170.7,
        "label": "Effective",
        "body": "1 April 2027",
        "body2": "May 27 exam: Dec 26 rules",
        "body2At": 1178.0,
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1178.784,
      "text": "May/Jun 2027 exam: 31 Dec 2026 rules govern",
      "tone": "coral"
    }
  },
  {
    "t0": 1186.764,
    "kind": "question",
    "heading": "EL Check 1 · Unexpected Loss",
    "question": "What absorbs Unexpected Loss?",
    "questionAt": 1187.01,
    "options": [
      {
        "t": 1192.884,
        "text": "Provisions",
        "correct": false
      },
      {
        "t": 1193.924,
        "text": "Bank capital",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1199.084,
    "answer": "Bank capital",
    "hold": {
      "start": 1194.684,
      "end": 1198.684,
      "dur": 4.0
    }
  },
  {
    "t0": 1200.144,
    "kind": "calcSum",
    "heading": "EL Check 2 · Quick Sum",
    "given": {
      "t": 1200.39,
      "text": "EAD = ₹10 cr · PD = 3% · LGD = 50%"
    },
    "prompt": {
      "t": 1207.544,
      "until": 1216.006,
      "text": "Expected Loss (lakh) = ?"
    },
    "steps": [
      {
        "t": 1216.006,
        "text": "10 × 3% × 50% = ₹0.15 cr = ₹15 lakh",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1208.006,
      "end": 1216.006,
      "dur": 8.0
    }
  },
  {
    "t0": 1218.124,
    "kind": "question",
    "heading": "EL Check 3 · Spread Hike Rule",
    "question": "Can bank raise credit spread on funding cost rise?",
    "questionAt": 1218.37,
    "revealAt": 1228.944,
    "answer": "No — only if borrower risk worsens",
    "hold": {
      "start": 1224.754,
      "end": 1228.754,
      "dur": 4.0
    }
  },
  {
    "t0": 1236.984,
    "kind": "cards",
    "heading": "Expected Loss Recap",
    "cards": [
      {
        "t": 1237.23,
        "label": "Formula",
        "body": "PD × (1−Rec) × EAD",
        "tone": "gold"
      },
      {
        "t": 1247.044,
        "label": "Absorbers",
        "body": "EL: Pricing · UL: Capital",
        "tone": "teal"
      }
    ]
  }
];
