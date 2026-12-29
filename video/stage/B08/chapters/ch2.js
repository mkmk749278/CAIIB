window.B08_CHAPTERS = window.B08_CHAPTERS || {};
window.B08_CHAPTERS[2] = [
  {
    "t0": 314.76,
    "kind": "cards",
    "heading": "Godavari Bank · 5 Exam Questions",
    "cards": [
      {
        "t": 314.76,
        "label": "Anchor RWA",
        "big": "₹12,500 cr",
        "sub": "Fixed for all 5 questions",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 322.67,
      "end": 326.67,
      "dur": 4
    }
  },
  {
    "t0": 327,
    "kind": "question",
    "heading": "Q1 · Common Equity Tier 1 (CET1)",
    "question": "Calculate CET1 after goodwill deduction.",
    "question2": "300 + 250 + 280 + 245 − 50 goodwill = ?",
    "question2At": 332.08,
    "question3": "Pause to compute CET1",
    "question3At": 344.68,
    "options": [],
    "revealAt": 361.26,
    "answer": "₹1,025 crore CET1",
    "answerTone": "teal",
    "hold": {
      "start": 346.03,
      "end": 361.03,
      "dur": 15,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 344.68,
      "text": "300 + 250 + 280 + 245 − 50 goodwill = ?"
    }
  },
  {
    "t0": 363.58,
    "kind": "calcSum",
    "heading": "Q1 · CET1 Worked",
    "steps": [
      {
        "t": 363.58,
        "text": "300 + 250 + 280 + 245 = ₹1,075 cr",
        "tone": "teal"
      },
      {
        "t": 374.32,
        "text": "1,075 − 50 goodwill = ₹1,025 cr",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 363.58,
      "presses": [
        {
          "t": 363.58,
          "k": "3"
        },
        {
          "t": 364.431,
          "k": "0"
        },
        {
          "t": 365.282,
          "k": "0"
        },
        {
          "t": 366.133,
          "k": "+"
        },
        {
          "t": 366.984,
          "k": "2"
        },
        {
          "t": 367.836,
          "k": "5"
        },
        {
          "t": 368.687,
          "k": "0"
        },
        {
          "t": 369.538,
          "k": "+"
        },
        {
          "t": 370.389,
          "k": "2"
        },
        {
          "t": 371.24,
          "k": "8"
        },
        {
          "t": 372.091,
          "k": "0"
        },
        {
          "t": 372.942,
          "k": "+"
        },
        {
          "t": 373.793,
          "k": "2"
        },
        {
          "t": 374.644,
          "k": "4"
        },
        {
          "t": 375.496,
          "k": "5"
        },
        {
          "t": 376.347,
          "k": "-"
        },
        {
          "t": 377.198,
          "k": "5"
        },
        {
          "t": 378.049,
          "k": "0"
        },
        {
          "t": 378.9,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 380.8,
    "kind": "question",
    "heading": "Q2 · AT1 & Total Tier 1",
    "question": "Q2: Additional Tier 1 & Total Tier 1",
    "question2": "PNCPS ₹250 cr = classic AT1",
    "question2At": 384.62,
    "question3": "CET1 ₹1,025 + AT1 ₹250 → Total Tier 1?",
    "question3At": 393.22,
    "options": [],
    "revealAt": 404.959,
    "answer": "₹1,275 crore Tier 1",
    "answerTone": "teal",
    "hold": {
      "start": 398.959,
      "end": 404.959,
      "dur": 6
    }
  },
  {
    "t0": 413.74,
    "kind": "question",
    "heading": "Q3 · Tier 2 Capital (Trap Zone)",
    "question": "Q3: Tier 2 Capital — exam trap zone",
    "question2": "Gen prov ₹150 · T2 bond ₹250 (3.5y) · Spec ₹90",
    "question2At": 419.12,
    "question3": "Which items count, and for how much?",
    "question3At": 432.46,
    "options": [],
    "revealAt": 445.3,
    "answer": "Spec = ₹0 · Gen = ₹125 · Bond = ₹150",
    "answerTone": "gold",
    "hold": {
      "start": 435,
      "end": 445,
      "dur": 10,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 432.46,
      "text": "Gen prov ₹150 · T2 bond ₹250 (3.5y) · Spec ₹90"
    }
  },
  {
    "t0": 445.84,
    "kind": "list",
    "heading": "Q3 · Sorting Tier 2 Items",
    "items": [
      {
        "t": 445.84,
        "label": "Spec Prov ₹90",
        "body": "Earmarked for bad loans",
        "body2": "₹0 counts in Tier 2",
        "body2At": 455.28,
        "tone": "coral"
      },
      {
        "t": 457.36,
        "label": "Gen Prov ₹150",
        "body": "Cap: 1.25% of Credit RWA",
        "tone": "gold"
      },
      {
        "t": 465.76,
        "label": "Capped Gen",
        "body": "1.25% × 10,000 = ₹125 cr",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 478.41,
    "kind": "cards",
    "heading": "General Provisions & Loss Reserves",
    "cards": [
      {
        "t": 478.41,
        "label": "Exam Label",
        "big": "1.25% Cap",
        "sub": "Of Credit RWA (not total)",
        "tone": "gold"
      },
      {
        "t": 482.75,
        "label": "All Included",
        "big": "4 Provisions",
        "sub": "Std · Float · UFCE · Country",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 493.37,
    "kind": "question",
    "heading": "Q3 · Tier 2 Bond Discount",
    "question": "Tier 2 bond: ₹250 cr (3.5 yrs left)",
    "question2": "Last 5 yrs: 20%/yr off → 40% off, 60% counts",
    "question2At": 497.61,
    "question3": "What is 60% of ₹250 crore?",
    "question3At": 507.87,
    "options": [],
    "revealAt": 517.005,
    "answer": "₹150 cr → Total Tier 2 = ₹275 cr",
    "answerTone": "gold",
    "hold": {
      "start": 510.79,
      "end": 516.79,
      "dur": 6
    }
  },
  {
    "t0": 521.17,
    "kind": "calcSum",
    "heading": "Q3 · Total Tier 2 Capital",
    "steps": [
      {
        "t": 521.17,
        "text": "250 × 0.60 = ₹150 cr (bond)",
        "tone": "teal"
      },
      {
        "t": 528.49,
        "text": "125 + 150 = ₹275 cr Tier 2",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 521.17,
      "presses": [
        {
          "t": 521.17,
          "k": "1"
        },
        {
          "t": 522.524,
          "k": "2"
        },
        {
          "t": 523.879,
          "k": "5"
        },
        {
          "t": 525.233,
          "k": "+"
        },
        {
          "t": 526.587,
          "k": "1"
        },
        {
          "t": 527.941,
          "k": "5"
        },
        {
          "t": 529.296,
          "k": "0"
        },
        {
          "t": 530.65,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 532.09,
    "kind": "trap",
    "heading": "Wording Trap · Discount vs Counts",
    "myth": {
      "t": 532.09,
      "strikeAt": 536.99,
      "label": "RBI Table Lists Discount",
      "body": "3.5 yrs left → 40% knocked OFF"
    },
    "truth": {
      "t": 536.99,
      "label": "What Counts",
      "big": "60% Counts",
      "sub": "Counting 40% costs the mark"
    }
  },
  {
    "t0": 546.53,
    "kind": "question",
    "heading": "Q4 · Compute All Three Ratios",
    "question": "CET1 1,025 · T1 1,275 · T2 275 on RWA 12,500",
    "question2": "Pause & run all 3 divisions",
    "question2At": 563.19,
    "subPrompt": {
      "t": 563.19,
      "text": "CET1 1,025 · T1 1,275 · T2 275 on RWA 12,500"
    },
    "options": [],
    "revealAt": 584.47,
    "answer": "CET1 8.2% · T1 10.2% · Total 12.4%",
    "answerTone": "teal",
    "hold": {
      "start": 566.14,
      "end": 584.14,
      "dur": 18,
      "pauseSign": true
    },
    "subNote": {
      "t": 553.59,
      "text": "Three ratios, one RWA"
    }
  },
  {
    "t0": 586.27,
    "kind": "calcSum",
    "heading": "Q4 · Godavari's Three Ratios",
    "steps": [
      {
        "t": 586.27,
        "text": "CET1: 1,025 ÷ 12,500 = 8.2%",
        "tone": "teal"
      },
      {
        "t": 593.31,
        "text": "Tier 1: 1,275 ÷ 12,500 = 10.2%",
        "tone": "teal"
      },
      {
        "t": 600.23,
        "text": "Total: 1,550 ÷ 12,500 = 12.4%",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 600.23,
      "presses": [
        {
          "t": 600.23,
          "k": "1"
        },
        {
          "t": 601.406,
          "k": "5"
        },
        {
          "t": 602.582,
          "k": "5"
        },
        {
          "t": 603.758,
          "k": "0"
        },
        {
          "t": 604.934,
          "k": "÷"
        },
        {
          "t": 606.11,
          "k": "1"
        },
        {
          "t": 607.286,
          "k": "2"
        },
        {
          "t": 608.462,
          "k": "5"
        },
        {
          "t": 609.638,
          "k": "0"
        },
        {
          "t": 610.814,
          "k": "0"
        },
        {
          "t": 611.99,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 612.99,
    "kind": "cards",
    "heading": "Check Against Buffer Bars",
    "cards": [
      {
        "t": 612.99,
        "label": "CET1 (Bar 8%)",
        "big": "8.2% ✓",
        "sub": "Clears 8.0%",
        "tone": "teal"
      },
      {
        "t": 617.903,
        "label": "Tier 1 (Bar 9.5%)",
        "big": "10.2% ✓",
        "sub": "Clears 9.5%",
        "tone": "teal"
      },
      {
        "t": 620.69,
        "label": "Total (Bar 11.5%)",
        "big": "12.4% ✓",
        "sub": "Clears 11.5%",
        "sub2": "Every bar is met",
        "sub2At": 623.59,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 625.73,
    "kind": "list",
    "heading": "Exam Twist · Working Backwards",
    "items": [
      {
        "t": 625.73,
        "label": "Given",
        "body": "Tier 1, AT1 & Tier 1 Ratio",
        "tone": "teal"
      },
      {
        "t": 636.69,
        "label": "Formulas",
        "body": "CET1 = T1 − AT1 · RWA = T1 ÷ Ratio",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 644.69,
        "label": "Decoy Alert",
        "body": "Ignore Total Assets",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 651.51,
    "kind": "question",
    "heading": "Inside the 9% Minimum Slots",
    "question": "Slots: 5.5% CET1 · 1.5% AT1 · 2% T2",
    "question2": "Godavari: 2% AT1 & 2.2% T2 — extra counts?",
    "question2At": 664.95,
    "options": [
      {
        "t": 654.63,
        "text": "Yes",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 672.99,
        "text": "No",
        "correct": false
      }
    ],
    "revealAt": 682.33,
    "answer": "Yes — once min T1 met",
    "answerTone": "teal",
    "hold": {
      "start": 678.02,
      "end": 682.02,
      "dur": 4
    }
  },
  {
    "t0": 692.47,
    "kind": "cards",
    "heading": "What Extra Tier 2 Cannot Do",
    "cards": [
      {
        "t": 692.47,
        "label": "Hard Wall",
        "big": "T2 ≠ T1",
        "sub": "7% T1 bar catches gap",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 700.137,
        "label": "CCB Leftover",
        "big": "2.7% ≥ 2.5%",
        "sub": "Only leftover CET1",
        "sub2": "8.2 − 5.5 = 2.7% clears",
        "sub2At": 707.877,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 721.557,
    "kind": "cards",
    "heading": "Zero AT1 · Broken Buffer",
    "cards": [
      {
        "t": 721.557,
        "label": "If AT1 = 0%",
        "big": "1.2% CCB",
        "sub": "CET1 plugs 1.5% T1 gap",
        "sub2": "Same 8.2%, broken buffer",
        "sub2At": 734.077,
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 738.337,
        "label": "Dec 2023 Exam",
        "big": "1.5% × RWA",
        "sub": "3 RWA figures given",
        "sub2": "Max AT1 inside min T1",
        "sub2At": 744.257,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 752.297,
    "kind": "question",
    "heading": "Q5 · 2026 RBI Dividend Directions",
    "question": "Q5: Equity Dividend (2026 Rules)",
    "question2": "PAT ₹200 cr · Net NPA ₹120 cr",
    "question2At": 759.437,
    "question3": "What is Adjusted PAT?",
    "question3At": 768.097,
    "options": [],
    "revealAt": 778.557,
    "answer": "Adjusted PAT = PAT − ½ Net NPA",
    "answer2": "200 − 60 = ₹140 crore",
    "answer2At": 783.417,
    "answerTone": "teal",
    "hold": {
      "start": 771.977,
      "end": 777.977,
      "dur": 6
    },
    "subPrompt": {
      "t": 768.097,
      "text": "PAT ₹200 cr · Net NPA ₹120 cr"
    }
  },
  {
    "t0": 791.517,
    "kind": "question",
    "heading": "Q5 · Maximum Equity Dividend",
    "question": "Band >8%+z to 10%+z → up to 20% Adj PAT",
    "question2": "CET1 8.2% · non-D-SIB (z = 0)",
    "question2At": 808.357,
    "question3": "What is 20% of ₹140 crore?",
    "question3At": 817.857,
    "subPrompt": {
      "t": 794.817,
      "text": "Up to 20% of Adjusted PAT"
    },
    "options": [],
    "revealAt": 831.049,
    "answer": "₹28 crore",
    "answer2": "Ceiling 75% PAT = ₹150 cr → Max ₹28 cr",
    "answer2At": 832.617,
    "answerTone": "gold",
    "hold": {
      "start": 820.769,
      "end": 830.769,
      "dur": 10,
      "pauseSign": true
    }
  },
  {
    "t0": 844.237,
    "kind": "cards",
    "heading": "Keep the Two Payout Tables Apart",
    "cards": [
      {
        "t": 844.237,
        "label": "CCB Table",
        "big": "≤ 8.0% CET1",
        "sub": "Conservation bites here",
        "tone": "coral"
      },
      {
        "t": 852.752,
        "label": "2026 Dividend Bands",
        "big": "> 8% + z",
        "sub": "Steps up from 20%",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 858.157,
    "kind": "question",
    "heading": "Sanity Check · Layer Rule",
    "question": "Can extra Tier 2 rescue a Tier 1 shortfall?",
    "options": [
      {
        "t": 861.517,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 864.477,
        "text": "No",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 870.017,
    "answer": "No — 7% T1 needs CET1 + AT1",
    "answerTone": "coral",
    "hold": {
      "start": 865.737,
      "end": 869.737,
      "dur": 4
    }
  },
  {
    "t0": 876.277,
    "kind": "list",
    "heading": "Clean Layers Recap",
    "items": [
      {
        "t": 878.157,
        "label": "CET1",
        "body": "Deduct goodwill",
        "tone": "coral"
      },
      {
        "t": 880.977,
        "label": "Tier 2 Out",
        "body": "Spec prov = ₹0",
        "tone": "coral"
      },
      {
        "t": 883.597,
        "label": "Gen Cap",
        "body": "1.25% Credit RWA",
        "tone": "gold"
      },
      {
        "t": 888.897,
        "label": "T2 Bonds",
        "body": "−20%/yr last 5 yrs",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 891.417,
      "end": 892.417,
      "dur": 1
    }
  }
];
