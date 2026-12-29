window.C09_CHAPTERS = window.C09_CHAPTERS || {};
window.C09_CHAPTERS[3] = [
  {
    "t0": 603.78,
    "kind": "question",
    "heading": "Recall · Expiry Day",
    "question": "On expiry day, time value is:",
    "options": [
      {
        "t": 608.62,
        "text": "Zero",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 608.62,
        "text": "Equals premium",
        "correct": false
      }
    ],
    "revealAt": 613.7,
    "answer": "Zero",
    "answer2": "Expiry payoff = intrinsic value",
    "answer2At": 614.74,
    "answerTone": "gold",
    "hold": {
      "start": 609.45,
      "end": 613.45,
      "dur": 4.0
    }
  },
  {
    "t0": 618.72,
    "kind": "cards",
    "heading": "Gross Payoff vs Net Profit",
    "cards": [
      {
        "t": 618.72,
        "label": "Gross Payoff",
        "big": "Ignores P",
        "sub": "Gross Payoff",
        "tone": "neutral",
        "sub2": "Expiry IV only",
        "sub2At": 624.7
      },
      {
        "t": 627.32,
        "label": "Buyer Net",
        "big": "Payoff − P",
        "sub": "Deduct premium",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 630.62,
        "label": "Seller Net",
        "big": "P − Payoff",
        "sub": "Mirror of buyer",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 633.62,
    "kind": "list",
    "heading": "Four Option Payoff Shapes",
    "items": [
      {
        "t": 633.62,
        "label": "Long Call",
        "body": "Overview",
        "tone": "gold",
        "highlight": true,
        "body2": "BE = K+P · Unlimited gain",
        "body2At": 646.12
      },
      {
        "t": 652.62,
        "label": "Long Put",
        "body": "BE = K−P · Max gain K−P",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 661.36,
        "label": "Short Call",
        "body": "Gain ≤ P",
        "body2": "Gain ≤ P · UNLIMITED loss",
        "body2At": 669.86,
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 672.46,
        "label": "Short Put",
        "body": "Gain ≤ P · Max loss K−P",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 676.6,
    "kind": "cards",
    "heading": "Put Best Case & Forward vs Option",
    "cards": [
      {
        "t": 676.6,
        "label": "Put Best Case",
        "big": "Seller: P",
        "sub": "Check buyer vs seller",
        "sub2": "Buyer max = K − P",
        "sub2At": 680.8,
        "tone": "gold"
      },
      {
        "t": 688.56,
        "label": "Forward @ 77",
        "big": "−₹2 / $",
        "sub": "Spot ends at 79",
        "tone": "coral"
      },
      {
        "t": 694.68,
        "label": "Put @ 77",
        "big": "Lapses",
        "sub": "Lose only premium",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 700.849,
    "kind": "cards",
    "heading": "Sum 2 · Importer USD-INR Call",
    "cards": [
      {
        "t": 700.849,
        "label": "Importer Call",
        "big": "$10,000",
        "sub": "10 lots · Exchange call",
        "tone": "neutral"
      },
      {
        "t": 709.569,
        "label": "Contract",
        "big": "Strike ₹84",
        "sub": "Premium ₹0.60 / $",
        "tone": "gold"
      },
      {
        "t": 719.409,
        "label": "FBIL Rate",
        "big": "₹85.20",
        "sub": "Expiry benchmark",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 721.149,
    "kind": "calcSum",
    "heading": "Sum 2 · Importer USD-INR Call",
    "steps": [
      {
        "t": 721.149,
        "text": "$10,000 · K=84 · P=0.60 · S=85.20",
        "tone": "neutral"
      },
      {
        "t": 721.149,
        "text": "Unit payoff = 85.20 − 84 = ₹1.20",
        "tone": "neutral"
      },
      {
        "t": 727.469,
        "text": "Net / $ = 1.20 − 0.60 = ₹0.60",
        "tone": "teal"
      },
      {
        "t": 734.209,
        "text": "0.60 × 10,000 = ₹6,000",
        "text2": "Net = ₹6,000 (Trap: ₹12,000 gross)",
        "text2At": 741.569,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 721.149,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 721.449,
          "k": "8"
        },
        {
          "t": 722.341,
          "k": "5"
        },
        {
          "t": 723.233,
          "k": "."
        },
        {
          "t": 724.124,
          "k": "2"
        },
        {
          "t": 725.016,
          "k": "-"
        },
        {
          "t": 725.908,
          "k": "8"
        },
        {
          "t": 726.8,
          "k": "4"
        },
        {
          "t": 727.691,
          "k": "-"
        },
        {
          "t": 728.583,
          "k": "0"
        },
        {
          "t": 729.475,
          "k": "."
        },
        {
          "t": 730.367,
          "k": "6"
        },
        {
          "t": 731.258,
          "k": "×"
        },
        {
          "t": 732.15,
          "k": "1"
        },
        {
          "t": 733.042,
          "k": "0"
        },
        {
          "t": 733.934,
          "k": "0"
        },
        {
          "t": 734.825,
          "k": "0"
        },
        {
          "t": 735.717,
          "k": "0"
        },
        {
          "t": 736.609,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 748.389,
    "kind": "cards",
    "heading": "FX Hedges & Total Premium Trap",
    "cards": [
      {
        "t": 748.389,
        "label": "FX Hedge Match",
        "big": "Imp: Call",
        "sub": "Caps rupee cost",
        "sub2": "Exporter: USD Put",
        "sub2At": 753.089,
        "tone": "gold"
      },
      {
        "t": 756.609,
        "label": "Total Premium Trap",
        "big": "Deduct Once",
        "sub": "Total payoff − total P",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 768.769,
    "kind": "calcSum",
    "heading": "Sum 3 · Long Put Net Profit",
    "steps": [
      {
        "t": 768.769,
        "text": "Put · 100 sh · K=500 · P=18 · S=465",
        "text2": "Put · 100 sh · K=500 · P=18 · S=465 → Net?",
        "text2At": 779.629,
        "tone": "neutral"
      },
      {
        "t": 793.849,
        "text": "Payoff = 500 − 465 = ₹35 / sh",
        "tone": "neutral"
      },
      {
        "t": 797.669,
        "text": "Net = (35 − 18) × 100 = ₹1,700",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 793.849,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 794.049,
          "k": "5"
        },
        {
          "t": 794.376,
          "k": "0"
        },
        {
          "t": 794.703,
          "k": "0"
        },
        {
          "t": 795.03,
          "k": "-"
        },
        {
          "t": 795.358,
          "k": "4"
        },
        {
          "t": 795.685,
          "k": "6"
        },
        {
          "t": 796.012,
          "k": "5"
        },
        {
          "t": 796.339,
          "k": "-"
        },
        {
          "t": 796.666,
          "k": "1"
        },
        {
          "t": 796.993,
          "k": "8"
        },
        {
          "t": 797.32,
          "k": "×"
        },
        {
          "t": 797.648,
          "k": "1"
        },
        {
          "t": 797.975,
          "k": "0"
        },
        {
          "t": 798.302,
          "k": "0"
        },
        {
          "t": 798.629,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 783.469,
      "end": 793.469,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 803.969,
    "kind": "calcSum",
    "heading": "Sum 4 · Long Call Net Profit",
    "steps": [
      {
        "t": 803.969,
        "text": "Call · 100 sh · K=520 · P=14 · S=505",
        "text2": "Call · 100 sh · K=520 · P=14 · S=505 → Net?",
        "text2At": 813.269,
        "tone": "neutral"
      },
      {
        "t": 823.569,
        "text": "S (505) < K (520) → Call lapses!",
        "tone": "coral"
      },
      {
        "t": 828.089,
        "text": "Payoff = 0 · Net Loss = −₹1,400",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 815.249,
      "end": 823.249,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 833.049,
    "kind": "question",
    "heading": "Check 1 · Payoffs",
    "question": "Quick check on payoffs:",
    "question2": "Put: K = ₹90, P = ₹4. Breakeven?",
    "question2At": 834.829,
    "options": [
      {
        "t": 838.629,
        "text": "₹86",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 838.629,
        "text": "₹94",
        "correct": false
      }
    ],
    "revealAt": 843.649,
    "answer": "₹86  (Strike − Premium)",
    "answerTone": "teal",
    "hold": {
      "start": 839.449,
      "end": 843.449,
      "dur": 4.0
    }
  },
  {
    "t0": 847.829,
    "kind": "question",
    "heading": "Check 2 · Unlimited Loss",
    "question": "Which position has unlimited loss?",
    "options": [
      {
        "t": 848.669,
        "text": "Naked Short Call",
        "correct": true,
        "revealTone": "coral"
      },
      {
        "t": 848.669,
        "text": "Short Put",
        "correct": false
      },
      {
        "t": 848.669,
        "text": "Long Call",
        "correct": false
      }
    ],
    "revealAt": 856.809,
    "answer": "Naked Short Call — no ceiling",
    "answer2": "Always deduct premium for net",
    "answer2At": 861.009,
    "answerTone": "coral",
    "hold": {
      "start": 852.579,
      "end": 856.579,
      "dur": 4.0
    }
  }
];
