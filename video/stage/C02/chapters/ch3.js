window.C02_CHAPTERS = window.C02_CHAPTERS || {};
window.C02_CHAPTERS[3] = [
  {
    "t0": 425.48,
    "kind": "question",
    "heading": "Adding Collateral · Market Repo",
    "questionAt": 427.12,
    "question": "Overnight borrowing with zero collateral?",
    "revealAt": 435.7,
    "answer": "Call Money",
    "answer2": "Pledge G-Secs for cheaper funds",
    "answer2At": 436.52,
    "answer3": "Pledge G-Secs → Market Repo",
    "answer3At": 441.26,
    "answerTone": "gold",
    "hold": {
      "start": 432.46,
      "end": 435.46,
      "dur": 3.0
    }
  },
  {
    "t0": 447.02,
    "kind": "cards",
    "heading": "Market Repo · Sec 45U RBI Act",
    "cards": [
      {
        "t": 447.02,
        "label": "Repo (Borrow)",
        "body": "Sell securities + buy back later",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 450.46,
        "label": "Buy-Back",
        "body": "Buy-back price includes interest",
        "body2": "Mirror: Reverse Repo = Lending",
        "body2At": 456.84,
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 459.24,
    "kind": "cards",
    "heading": "Nov 2025 Repo Directions",
    "cards": [
      {
        "t": 459.24,
        "label": "Scope",
        "body": "Market repos (excludes LAF & MSF)",
        "tone": "teal"
      },
      {
        "t": 471.0,
        "label": "Tenor & DvP",
        "big": "1 d – 1 Yr",
        "sub": "T+0 or T+1 · DvP",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 482.4,
    "kind": "cards",
    "heading": "Eligible Repo Collateral",
    "cards": [
      {
        "t": 482.4,
        "label": "Core Paper",
        "body": "G-Secs · Corp Bonds · CP · CD · Debt ETFs",
        "tone": "teal"
      },
      {
        "t": 495.4,
        "label": "Added 11 Nov 2025",
        "big": "Municipal Bonds",
        "sub": "Min 2% haircut",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 508.4,
    "kind": "question",
    "heading": "Sharpest Repo Trap",
    "questionAt": 510.42,
    "question": "Borrow in repo against own subsidiary's bonds?",
    "options": [
      {
        "t": 510.42,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 510.42,
        "text": "Never — barred",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 519.88,
    "answer": "Never",
    "answer2": "Own or related-entity paper barred",
    "answer2At": 521.72,
    "answerTone": "coral",
    "hold": {
      "start": 515.58,
      "end": 519.58,
      "dur": 4.0
    }
  },
  {
    "t0": 529.66,
    "kind": "cards",
    "heading": "Repo Participants",
    "cards": [
      {
        "t": 529.66,
        "label": "Allowed",
        "body": "Regulated entities · Listed firms · 5 AIFIs (NaBFID)",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 542.5,
        "label": "Excluded",
        "body": "Individuals & HUFs kept out",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 548.12,
    "kind": "calcSum",
    "heading": "Repo Haircut Math",
    "steps": [
      {
        "t": 551.14,
        "text": "₹200 cr Municipal bonds · 2% haircut",
        "tone": "neutral"
      },
      {
        "t": 557.18,
        "text": "Haircut = ₹4 cr → Cash = ₹196 cr",
        "tone": "gold"
      },
      {
        "t": 566.84,
        "text": "Check: 200 × 0.98 = ₹196 cr",
        "tone": "gold"
      },
      {
        "t": 574.4,
        "text": "CP & CD min haircut = 1.5%",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 566.84,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 568.08,
          "k": "2"
        },
        {
          "t": 568.35,
          "k": "0"
        },
        {
          "t": 568.62,
          "k": "0"
        },
        {
          "t": 568.72,
          "k": "×"
        },
        {
          "t": 569.08,
          "k": "0"
        },
        {
          "t": 569.349,
          "k": "."
        },
        {
          "t": 569.618,
          "k": "9"
        },
        {
          "t": 569.887,
          "k": "8"
        },
        {
          "t": 570.26,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 580.02,
    "kind": "list",
    "heading": "Repo Case Sequence (Dec 2026)",
    "items": [
      {
        "t": 592.24,
        "text": "1. Deduct haircut → First-leg cash",
        "tone": "gold"
      },
      {
        "t": 595.68,
        "text": "2. Interest = Cash × Rate × Days ÷ 365",
        "tone": "teal"
      },
      {
        "t": 602.7,
        "text": "3. Add interest → Repurchase price",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 606.52,
    "kind": "cards",
    "heading": "Reporting & CRR/SLR Relief",
    "cards": [
      {
        "t": 606.52,
        "label": "G-Sec Repo",
        "big": "Exempt",
        "sub": "No CRR/SLR · Report 15 min",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 616.26,
        "label": "Corp Bond Repo",
        "big": "Counts",
        "sub": "G-Sec relief only",
        "sub2": "Corp repo attracts CRR & SLR",
        "sub2At": 621.56,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 626.86,
    "kind": "cards",
    "heading": "Dec 2026 Case · G-Sec Repo",
    "cards": [
      {
        "t": 634.72,
        "label": "Bonds",
        "body": "G-Sec FV ₹10 cr",
        "body2": "FV ₹10 cr · Clean ₹99",
        "body2At": 636.02,
        "tone": "gold"
      },
      {
        "t": 639.52,
        "label": "Accrued",
        "body": "Coupon 7.2% · 50 days ago",
        "tone": "teal"
      },
      {
        "t": 644.2,
        "label": "Repo Terms",
        "body": "2% haircut · 6% · 10 days",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 648.237,
    "kind": "calcSum",
    "heading": "Step 1 & 2 · Dirty Price & Cash",
    "steps": [
      {
        "t": 652.417,
        "text": "Earned 50 days accrued interest",
        "text2": "G-Sec accrued: 360-day year",
        "text2At": 657.477,
        "text3": "Dirty price (clean + accrued) = ?",
        "text3At": 662.157,
        "tone": "teal"
      },
      {
        "t": 675.697,
        "text": "7.2 × 50 ÷ 360 = ₹1",
        "text2": "99 + 1 = ₹100 dirty price",
        "text2At": 681.317,
        "text3": "Bonds worth = ₹10 crore",
        "text3At": 684.137,
        "tone": "gold"
      },
      {
        "t": 686.577,
        "text": "Step 2: Cash today",
        "text2": "Less 2% haircut → Cash = ₹9.80 cr",
        "text2At": 689.457,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 675.697,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 675.697,
          "k": "7"
        },
        {
          "t": 675.966,
          "k": "."
        },
        {
          "t": 676.236,
          "k": "2"
        },
        {
          "t": 676.397,
          "k": "×"
        },
        {
          "t": 676.637,
          "k": "5"
        },
        {
          "t": 677.117,
          "k": "0"
        },
        {
          "t": 677.217,
          "k": "÷"
        },
        {
          "t": 678.037,
          "k": "3"
        },
        {
          "t": 678.037,
          "k": "6"
        },
        {
          "t": 678.037,
          "k": "0"
        },
        {
          "t": 678.857,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 663.317,
      "end": 675.317,
      "dur": 12.0,
      "label": "Dirty price (360-day year)?"
    }
  },
  {
    "t0": 694.097,
    "kind": "calcSum",
    "heading": "Step 3 · Repo Interest (365-Day)",
    "steps": [
      {
        "t": 697.017,
        "text": "Money-market year = 365 days",
        "text2": "9,80,00,000 × 6% × 10 ÷ 365 = ?",
        "text2At": 702.437,
        "tone": "neutral"
      },
      {
        "t": 718.877,
        "text": "Interest = ₹1,61,096",
        "tone": "gold"
      },
      {
        "t": 723.377,
        "text": "Payback = ₹9,81,61,096",
        "tone": "gold"
      },
      {
        "t": 727.023,
        "text": "Trap: 360d bond vs 365d repo",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 718.877,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 718.877,
          "k": "9"
        },
        {
          "t": 719.006,
          "k": "8"
        },
        {
          "t": 719.134,
          "k": "0"
        },
        {
          "t": 719.263,
          "k": "0"
        },
        {
          "t": 719.391,
          "k": "0"
        },
        {
          "t": 719.52,
          "k": "0"
        },
        {
          "t": 719.648,
          "k": "0"
        },
        {
          "t": 719.777,
          "k": "0"
        },
        {
          "t": 719.877,
          "k": "×"
        },
        {
          "t": 719.977,
          "k": "0"
        },
        {
          "t": 720.11,
          "k": "."
        },
        {
          "t": 720.244,
          "k": "0"
        },
        {
          "t": 720.377,
          "k": "6"
        },
        {
          "t": 720.477,
          "k": "×"
        },
        {
          "t": 720.577,
          "k": "1"
        },
        {
          "t": 720.777,
          "k": "0"
        },
        {
          "t": 720.877,
          "k": "÷"
        },
        {
          "t": 720.977,
          "k": "3"
        },
        {
          "t": 721.177,
          "k": "6"
        },
        {
          "t": 721.377,
          "k": "5"
        },
        {
          "t": 721.577,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 704.467,
      "end": 718.467,
      "dur": 14.0,
      "label": "Repurchase price (365-day year)?"
    }
  },
  {
    "t0": 736.957,
    "kind": "cards",
    "heading": "TREPS · Triparty Repo",
    "cards": [
      {
        "t": 736.957,
        "label": "Triparty",
        "body": "3rd party manages collateral",
        "tone": "gold"
      },
      {
        "t": 745.177,
        "label": "Screen & CCP",
        "body": "Clearcorp screen · CCIL CCP",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 755.297,
        "label": "5 Nov 2018",
        "body": "Replaced CBLO · ₹5 lakh min",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 768.017,
    "kind": "question",
    "heading": "Repo Check · 1 of 3",
    "questionAt": 769.837,
    "question": "Borrow in repo against subsidiary's bonds?",
    "revealAt": 778.577,
    "answer": "No — related-entity paper barred",
    "answerTone": "coral",
    "hold": {
      "start": 774.287,
      "end": 778.287,
      "dur": 4.0
    }
  },
  {
    "t0": 785.457,
    "kind": "question",
    "heading": "Repo Check · 2 of 3",
    "question": "First-leg settlement cycle for market repo?",
    "revealAt": 793.697,
    "answer": "T+0 or T+1 on DvP",
    "answerTone": "teal",
    "hold": {
      "start": 789.477,
      "end": 793.477,
      "dur": 4.0
    }
  },
  {
    "t0": 801.447,
    "kind": "question",
    "heading": "Repo Check · 3 of 3",
    "question": "Which instrument did TREPS replace in 2018?",
    "revealAt": 810.737,
    "answer": "CBLO",
    "answer2": "Repo 1d–1yr DvP · No related paper",
    "answer2At": 811.497,
    "answer3": "Municipal 2% haircut · TREPS replaced CBLO",
    "answer3At": 821.077,
    "answerTone": "gold",
    "hold": {
      "start": 806.267,
      "end": 810.267,
      "dur": 4.0
    }
  }
];
