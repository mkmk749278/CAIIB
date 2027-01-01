window.ABM_C02_CHAPTERS = window.ABM_C02_CHAPTERS || {};
window.ABM_C02_CHAPTERS[3] = [
  {
    "t0": 470.98,
    "kind": "cards",
    "heading": "Company Borrower · MOA & AOA",
    "cards": [
      {
        "t": 470.98,
        "label": "Companies Act",
        "big": "Separate Person",
        "sub": "Limited liability",
        "tone": "teal"
      },
      {
        "t": 489.34,
        "label": "Charter",
        "big": "MOA & AOA",
        "sub": "Objects & rules",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 481.08,
        "text": "₹1 Cr term loan for machine",
        "tone": "teal"
      },
      {
        "t": 482.04,
        "text": "Separate person · Limited liability",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 496.58,
    "kind": "cards",
    "heading": "Section 179 · Board Resolution",
    "cards": [
      {
        "t": 496.58,
        "label": "Section 179",
        "big": "Board Meeting",
        "sub": "Mandatory rule",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 508.28,
        "label": "Certified Copy",
        "big": "Limit & Signers",
        "sub": "No solo founder",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 503.16,
        "text": "Board resolution at a Board meeting",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 519.06,
    "kind": "question",
    "heading": "Section 180(1)(c) · Borrowing Limit",
    "question": "When is a 3/4ths Special Resolution needed?",
    "subPrompt": {
      "t": 529.68,
      "text": "Above the Board resolution"
    },
    "hold": {
      "start": 534.48,
      "end": 537.48
    },
    "revealAt": 537.8,
    "answer": "When borrowings cross equity cushion",
    "answer2At": 550.36,
    "answer2": "Sec 180(1)(c) · Borrowing-limit section"
  },
  {
    "t0": 561.02,
    "kind": "list",
    "heading": "Equity Ceiling · Three Components",
    "items": [
      {
        "t": 563.56,
        "text": "1. Paid-up Share Capital",
        "tone": "gold"
      },
      {
        "t": 564.56,
        "text": "2. Free Reserves (past profits)",
        "tone": "teal"
      },
      {
        "t": 569.04,
        "text": "3. Securities Premium",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 575.04,
    "kind": "cards",
    "heading": "Excluded vs Counted Borrowings",
    "cards": [
      {
        "t": 575.04,
        "label": "Left Out",
        "big": "Temp Bank Loans",
        "sub": "Demand / <= 6 mo",
        "tone": "teal"
      },
      {
        "t": 589.16,
        "label": "Catch",
        "big": "Capex Counts",
        "sub": "Machinery loan",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 577.78,
        "text": "CC & bill discounting excluded",
        "tone": "teal"
      },
      {
        "t": 601.68,
        "text": "Equity ceiling vs counted debt",
        "tone": "gold"
      },
      {
        "t": 606.86,
        "text": "All debt except short bank loans",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 611.22,
    "kind": "trap",
    "heading": "Revaluation Reserve Never Counts",
    "myth": {
      "t": 611.22,
      "label": "Paper Gain",
      "body": "Revaluation reserve on old land",
      "body2At": 613.96,
      "body2": "Higher book value on old land",
      "strikeAt": 620.84,
      "tone": "coral"
    },
    "truth": {
      "t": 622.3,
      "label": "Rule",
      "body": "Not a free reserve · Never counted",
      "tone": "gold"
    },
    "foots": [
      {
        "t": 616.5,
        "text": "Only the books went up",
        "tone": "gold"
      },
      {
        "t": 620.84,
        "text": "No money came in",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 624.28,
    "kind": "calcSum",
    "heading": "Worked Example · Public Company",
    "given": {
      "t": 632.02,
      "text": "Cap ₹6 · Res ₹3 · Prem ₹1 Cr"
    },
    "steps": [
      {
        "t": 632.02,
        "text": "Ceiling: 6 + 3 + 1 = ₹10 Cr",
        "tone": "gold"
      },
      {
        "t": 651.4,
        "text": "Existing: TL ₹7 Cr (skip ₹2 CC)",
        "tone": "teal"
      },
      {
        "t": 662.5,
        "text": "Counted: 7 + 4 = ₹11 Cr > ₹10",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 673.72,
        "text": "Check: 10 − 7 = ₹3 · Excess ₹1",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 624.28,
      "presses": [
        {
          "t": 635.34,
          "k": "6"
        },
        {
          "t": 637.02,
          "k": "+"
        },
        {
          "t": 638.22,
          "k": "3"
        },
        {
          "t": 640.7,
          "k": "="
        },
        {
          "t": 641.46,
          "k": "+"
        },
        {
          "t": 643.34,
          "k": "1"
        },
        {
          "t": 646.1,
          "k": "="
        },
        {
          "t": 666.6,
          "k": "C"
        },
        {
          "t": 666.76,
          "k": "7"
        },
        {
          "t": 667.38,
          "k": "+"
        },
        {
          "t": 664.32,
          "k": "4"
        },
        {
          "t": 669.64,
          "k": "="
        },
        {
          "t": 675.08,
          "k": "C"
        },
        {
          "t": 675.23,
          "k": "1"
        },
        {
          "t": 675.38,
          "k": "0"
        },
        {
          "t": 675.32,
          "k": "−"
        },
        {
          "t": 675.6,
          "k": "7"
        },
        {
          "t": 676.86,
          "k": "="
        }
      ]
    },
    "foots": [
      {
        "t": 634.7,
        "text": "Paid-up Capital: ₹6 Cr",
        "tone": "gold"
      },
      {
        "t": 648.2,
        "text": "Now count borrowings",
        "tone": "teal"
      },
      {
        "t": 654.34,
        "text": "Skip ₹2 Cr CC (repayable on demand)",
        "tone": "teal"
      },
      {
        "t": 662.5,
        "text": "Old 7 + new 4, against a ceiling of 10",
        "tone": "coral"
      },
      {
        "t": 673.72,
        "text": "Room ₹3 Cr, asked for ₹4 Cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 686.18,
    "kind": "cards",
    "heading": "Private Company · MCA Exemption",
    "cards": [
      {
        "t": 686.18,
        "label": "MCA Rule",
        "big": "Exempt",
        "sub": "No Sec 180(1)(c)",
        "tone": "teal"
      },
      {
        "t": 697.32,
        "label": "Condition",
        "big": "Clean ROC",
        "sub": "No filing default",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 689.84,
        "text": "Exempt for private companies",
        "tone": "teal"
      },
      {
        "t": 706.78,
        "text": "No SR needed with clean filings",
        "tone": "teal"
      },
      {
        "t": 719.3,
        "text": "Still needs Board Resolution",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 724.44,
    "kind": "calcSum",
    "heading": "Your Turn · Public Company",
    "given": {
      "t": 724.44,
      "text": "Cap ₹5 · Res ₹2 · Prem ₹1 Cr",
      "text2At": 733.36,
      "text2": "5, 2, 1 · TL ₹4 · CC ₹3 · New ₹5 Cr"
    },
    "prompt": {
      "t": 743.76,
      "until": 776.72,
      "text": "Ceiling? Need Special Resolution?"
    },
    "hold": {
      "start": 751.48,
      "end": 776.48
    },
    "steps": [
      {
        "t": 776.72,
        "text": "Ceiling: 5 + 2 + 1 = ₹8 Cr",
        "tone": "gold"
      },
      {
        "t": 782.62,
        "text": "Counted: Skip ₹3 CC · 4 + 5 = ₹9",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 796.1,
        "text": "Verdict: Yes · Room ₹4 · Excess ₹1",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 741,
        "text": "New term loan request: ₹5 Cr",
        "tone": "gold"
      },
      {
        "t": 747.98,
        "text": "Pause video if you need more time",
        "tone": "teal"
      },
      {
        "t": 778.32,
        "text": "Ceiling = ₹8 Cr",
        "tone": "gold"
      },
      {
        "t": 786.42,
        "text": "9 Cr > 8 Cr · Special Resolution",
        "tone": "coral"
      },
      {
        "t": 796.1,
        "text": "Room ₹4 Cr, asked for ₹5 Cr",
        "tone": "teal"
      }
    ]
  }
];
