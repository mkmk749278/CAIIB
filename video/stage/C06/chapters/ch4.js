window.C06_CHAPTERS = window.C06_CHAPTERS || {};
window.C06_CHAPTERS[4] = [
  {
    "t0": 636.999,
    "kind": "question",
    "heading": "Bridge · From Percent to Rupees",
    "question": "Modified Duration measures % change for how many bps?",
    "options": [
      {
        "t": 636.999,
        "text": "1 basis point",
        "correct": false
      },
      {
        "t": 644.919,
        "text": "100 basis points (1%)",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 650.099,
    "answer": "100 Basis Points (1%)",
    "answer2": "Desks Lose Rupees, Not Percentages",
    "answer2At": 653.199,
    "answerTone": "gold",
    "hold": {
      "start": 645.779,
      "end": 649.779,
      "dur": 4.0
    }
  },
  {
    "t0": 658.079,
    "kind": "cards",
    "heading": "Basis Point Value (BPV / PV01)",
    "cards": [
      {
        "t": 658.079,
        "label": "Definition",
        "big": "₹ per 1 bp",
        "sub": "Value change for 0.01% shift",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 669.059,
        "label": "Formula",
        "big": "MV × MD × 0.0001",
        "sub": "1 bp = 1/100 of 1%",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 679.999,
    "kind": "cards",
    "heading": "BPV Desk Shortcut & Golden Rule",
    "cards": [
      {
        "t": 679.999,
        "label": "Per ₹1 Crore MV",
        "big": "₹1,000 × MD",
        "sub": "Instant mental BPV check",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 688.359,
        "label": "Single Bond Rule",
        "big": "Market Price",
        "sub": "NEVER use face value",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 698.019,
    "kind": "calcSum",
    "heading": "Your Turn · BPV & 25-bp Rupee Loss",
    "given": {
      "t": 698.019,
      "text": "Your Turn: Compute BPV & Loss",
      "text2": "MV = ₹1 Crore · MD = 4.5 · Yield +25 bps",
      "text2At": 698.559
    },
    "prompt": {
      "t": 704.619,
      "until": 724.819,
      "text": "Compute BPV and total rupee loss"
    },
    "steps": [
      {
        "t": 724.819,
        "text": "BPV = 1,00,00,000 × 4.5 × 0.0001 = ₹4,500 / bp",
        "tone": "teal"
      },
      {
        "t": 734.679,
        "text": "Loss = ₹4,500 × 25 bps = ₹1,12,500",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 724.819,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 724.819,
          "k": "1"
        },
        {
          "t": 725.037,
          "k": "0"
        },
        {
          "t": 725.255,
          "k": "0"
        },
        {
          "t": 725.473,
          "k": "0"
        },
        {
          "t": 725.691,
          "k": "0"
        },
        {
          "t": 725.908,
          "k": "0"
        },
        {
          "t": 726.126,
          "k": "0"
        },
        {
          "t": 726.344,
          "k": "0"
        },
        {
          "t": 726.562,
          "k": "×"
        },
        {
          "t": 726.78,
          "k": "4"
        },
        {
          "t": 726.998,
          "k": "."
        },
        {
          "t": 727.216,
          "k": "5"
        },
        {
          "t": 727.434,
          "k": "×"
        },
        {
          "t": 727.652,
          "k": "0"
        },
        {
          "t": 727.87,
          "k": "."
        },
        {
          "t": 728.087,
          "k": "0"
        },
        {
          "t": 728.305,
          "k": "0"
        },
        {
          "t": 728.523,
          "k": "0"
        },
        {
          "t": 728.741,
          "k": "1"
        },
        {
          "t": 728.959,
          "k": "="
        },
        {
          "t": 734.679,
          "k": "×"
        },
        {
          "t": 735.212,
          "k": "2"
        },
        {
          "t": 735.746,
          "k": "5"
        },
        {
          "t": 736.279,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 709.589,
      "end": 724.589,
      "dur": 15.0
    }
  },
  {
    "t0": 739.759,
    "kind": "calcSum",
    "heading": "Reverse BPV · Jun 2025 Exam Pattern",
    "given": {
      "t": 739.759,
      "text": "Loss = ₹25,000 when yields rose 0.25%"
    },
    "prompt": {
      "t": 748.919,
      "until": 756.759,
      "text": "Find BPV (convert % to bps first!)"
    },
    "steps": [
      {
        "t": 756.759,
        "text": "0.25% = 25 basis points (not 0.25)",
        "tone": "teal"
      },
      {
        "t": 762.159,
        "text": "BPV = 25,000 ÷ 25 = ₹1,000 / bp",
        "tone": "gold"
      },
      {
        "t": 766.739,
        "text": "Trap: 0.001 instead of 0.0001 = 10× too large!",
        "tone": "rose"
      }
    ],
    "calc": {
      "t": 762.159,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 762.159,
          "k": "2"
        },
        {
          "t": 762.435,
          "k": "5"
        },
        {
          "t": 762.711,
          "k": "0"
        },
        {
          "t": 762.987,
          "k": "0"
        },
        {
          "t": 763.263,
          "k": "0"
        },
        {
          "t": 763.538,
          "k": "÷"
        },
        {
          "t": 763.814,
          "k": "2"
        },
        {
          "t": 764.09,
          "k": "5"
        },
        {
          "t": 764.366,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 750.519,
      "end": 756.519,
      "dur": 6.0
    }
  },
  {
    "t0": 775.679,
    "kind": "cards",
    "heading": "RBI Update · Gross PV01 Cap Deleted",
    "cards": [
      {
        "t": 775.679,
        "label": "Old Rule (Outdated)",
        "big": "0.25% of NW",
        "sub": "Old gross PV01 derivative cap",
        "tone": "rose"
      },
      {
        "t": 784.759,
        "label": "19 Oct 2026",
        "big": "Cap Deleted",
        "sub": "Board-approved limits govern",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 794.459,
    "kind": "question",
    "heading": "BPV Check 1 · Which Desk Loses More?",
    "question": "Rates rise 10 bps: BPV ₹20,000 vs BPV ₹40,000?",
    "options": [
      {
        "t": 796.719,
        "text": "₹20,000 desk (₹2 lakh)",
        "correct": false
      },
      {
        "t": 803.139,
        "text": "₹40,000 desk (₹4 lakh)",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 808.739,
    "answer": "₹40,000 Desk Loses ₹4 Lakh vs ₹2 Lakh",
    "answerTone": "gold",
    "hold": {
      "start": 804.539,
      "end": 808.539,
      "dur": 4.0
    }
  },
  {
    "t0": 812.679,
    "kind": "question",
    "heading": "BPV Check 2 · 31 Dec 2026 Rule",
    "question": "Does RBI's 0.25% PV01 cap apply on 31 Dec 2026?",
    "options": [
      {
        "t": 812.679,
        "text": "Yes — still in force",
        "correct": false
      },
      {
        "t": 816.419,
        "text": "No — deleted 19 Oct 2026",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 824.099,
    "answer": "No",
    "answer2": "Deleted by RBI on 19 October 2026",
    "answer2At": 824.879,
    "answerTone": "teal",
    "hold": {
      "start": 819.859,
      "end": 823.859,
      "dur": 4.0
    }
  }
];
