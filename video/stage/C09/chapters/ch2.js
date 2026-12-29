window.C09_CHAPTERS = window.C09_CHAPTERS || {};
window.C09_CHAPTERS[2] = [
  {
    "t0": 234.62,
    "kind": "question",
    "heading": "Recall · Seller's Ceiling",
    "question": "Maximum an option seller can ever earn?",
    "options": [
      {
        "t": 237.66,
        "text": "Unlimited",
        "correct": false
      },
      {
        "t": 237.66,
        "text": "Upfront premium",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 245.08,
    "answer": "Upfront premium only",
    "answer2": "Next: Spot vs Strike = Moneyness",
    "answer2At": 247.92,
    "answerTone": "gold",
    "hold": {
      "start": 240.88,
      "end": 244.88,
      "dur": 4
    }
  },
  {
    "t0": 252.88,
    "kind": "question",
    "heading": "Call Moneyness",
    "question": "When is a Call immediately valuable?",
    "options": [
      {
        "t": 256.52,
        "text": "Spot > Strike",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 256.52,
        "text": "Spot < Strike",
        "correct": false
      }
    ],
    "revealAt": 262.92,
    "answer": "Spot > Strike → ITM",
    "answer2": "S = K → ATM  ·  S < K → OTM",
    "answer2At": 268.96,
    "answerTone": "gold",
    "hold": {
      "start": 258.68,
      "end": 262.68,
      "dur": 4
    }
  },
  {
    "t0": 272.6,
    "kind": "trap",
    "heading": "Put Moneyness · The Mirror Rule",
    "myth": {
      "t": 272.6,
      "label": "Exam Trap",
      "body": "Exam Trap",
      "body2": "Put is ITM when Spot > Strike",
      "body2At": 274.92
    },
    "truth": {
      "t": 280.12,
      "label": "Put Flips It",
      "body": "Right to SELL at K",
      "body2": "Sell @ ₹500 vs market ₹480 → wins!",
      "body2At": 283.44,
      "body3": "ITM: S < K  ·  ATM: S = K  ·  OTM: S > K",
      "body3At": 287.9
    },
    "strikeAt": 279.24
  },
  {
    "t0": 295.02,
    "kind": "cards",
    "heading": "Two Classic Moneyness Traps",
    "cards": [
      {
        "t": 295.02,
        "label": "Trap 1 · Premium",
        "big": "Distractor",
        "sub": "Trap 1 · Premium",
        "sub2": "S, K & P printed together",
        "sub2At": 302.72,
        "tone": "coral",
        "highlight": true,
        "sub3": "Compare Spot vs Strike only",
        "sub3At": 310.52
      },
      {
        "t": 315.48,
        "label": "Trap 2 · ITM ≠ BE",
        "big": "K + Prem",
        "sub": "Keep ITM & BE apart",
        "sub2": "ITM: S > K · BE: K + P",
        "sub2At": 317.22,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 324.62,
    "kind": "cards",
    "heading": "Option Premium = Two Blocks",
    "cards": [
      {
        "t": 324.62,
        "label": "Intrinsic Value (IV)",
        "big": "≥ ₹0",
        "sub": "Exercise value now",
        "sub2": "Call: S−K · Put: K−S",
        "sub2At": 331,
        "sub3": "ATM & OTM → IV = 0",
        "sub3At": 342.8,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 329.74,
        "label": "Time Value (TV)",
        "big": "P − IV",
        "sub": "Favourable move odds",
        "sub2": "All ATM/OTM prem = TV",
        "sub2At": 347.3,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 353.72,
    "kind": "calcSum",
    "heading": "Quick Sum 1 · Premium Split",
    "steps": [
      {
        "t": 353.72,
        "text": "Call: S=₹525 · K=₹510 · P=₹22",
        "tone": "neutral"
      },
      {
        "t": 361.68,
        "text": "IV = 525 − 510 = ₹15",
        "tone": "gold"
      },
      {
        "t": 367.44,
        "text": "TV = 22 − 15 = ₹7",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 361.68,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 361.88,
          "k": "5"
        },
        {
          "t": 362.266,
          "k": "2"
        },
        {
          "t": 362.651,
          "k": "5"
        },
        {
          "t": 363.037,
          "k": "-"
        },
        {
          "t": 363.423,
          "k": "5"
        },
        {
          "t": 363.809,
          "k": "1"
        },
        {
          "t": 364.194,
          "k": "0"
        },
        {
          "t": 364.58,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 370.98,
    "kind": "cards",
    "heading": "Intrinsic Value · Exam Appearances",
    "cards": [
      {
        "t": 370.98,
        "label": "Asked",
        "big": "Jul 2024",
        "sub": "Intrinsic value",
        "tone": "gold"
      },
      {
        "t": 374.14,
        "label": "Asked",
        "big": "Dec 2025",
        "sub": "Intrinsic value",
        "tone": "teal"
      },
      {
        "t": 375.9,
        "label": "Asked",
        "big": "Dec 2026",
        "sub": "Intrinsic value",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 378.16,
    "kind": "cards",
    "heading": "Reverse Strike & Time Decay",
    "cards": [
      {
        "t": 378.16,
        "label": "ITM Call",
        "big": "K = S − IV",
        "sub": "Reverse strike",
        "sub2": "Spot − IV",
        "sub2At": 382.38,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 387.2,
        "label": "ITM Put",
        "big": "K = S + IV",
        "sub": "Spot + IV",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 391.2,
        "label": "Time Value",
        "big": "0 at Expiry",
        "sub": "Melts to zero",
        "sub2": "Peak at ATM",
        "sub2At": 397.08,
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 400.06,
    "kind": "list",
    "heading": "5 Drivers of Option Premium",
    "items": [
      {
        "t": 400.06,
        "label": "Spot ↑",
        "body": "Overview",
        "body2": "Spot price",
        "body2At": 402.48,
        "body3": "Driver directions:",
        "body3At": 416.04,
        "tone": "gold",
        "body4": "Call ↑ · Put ↓",
        "body4At": 419.44
      },
      {
        "t": 403.06,
        "label": "Strike ↑",
        "body": "Strike price",
        "body2": "Call ↓ · Put ↑",
        "body2At": 425.98,
        "tone": "teal"
      },
      {
        "t": 404,
        "label": "Time & Vol ↑",
        "body": "Vol lifts BOTH",
        "body2": "Time lifts BOTH",
        "body2At": 427.94,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 407.94,
        "label": "Rate ↑",
        "body": "Interest rate",
        "body2": "Rate ↑: Call ↑ · Put ↓",
        "body2At": 431.08,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 435.02,
    "kind": "question",
    "heading": "Trap · Forward vs Option",
    "question": "Option premium = interest gap alone?",
    "options": [
      {
        "t": 436.92,
        "text": "Yes, interest only",
        "correct": false
      },
      {
        "t": 436.92,
        "text": "No, + strike, time, vol",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 446.1,
    "answer": "No — not like a forward",
    "answer2": "Prices strike, time & volatility",
    "answer2At": 447.12,
    "answerTone": "gold",
    "hold": {
      "start": 441.83,
      "end": 445.83,
      "dur": 4
    }
  },
  {
    "t0": 456,
    "kind": "list",
    "heading": "The Five Option Greeks",
    "items": [
      {
        "t": 456,
        "label": "Delta (Δ)",
        "body": "Overview",
        "body2": "1 input moves → prem?",
        "body2At": 459.78,
        "tone": "gold",
        "highlight": true,
        "body3": "Per ₹1 spot move",
        "body3At": 465.6
      },
      {
        "t": 468.68,
        "label": "Gamma (Γ)",
        "body": "Speed of Delta",
        "tone": "teal"
      },
      {
        "t": 472.18,
        "label": "Theta (Θ)",
        "body": "1-day time decay",
        "tone": "coral"
      },
      {
        "t": 477.52,
        "label": "Vega · Rho",
        "body": "Vega = volatility",
        "body2": "Vega = vol · Rho = rate",
        "body2At": 479.86,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 482.1,
    "kind": "question",
    "heading": "Delta Check",
    "question": "Call Δ ∈ [0,1] · Put Δ ∈ [−1,0]",
    "question2": "Δ = 0.6, share +₹5 → premium rises?",
    "question2At": 488,
    "options": [
      {
        "t": 492.7,
        "text": "₹2.00",
        "correct": false
      },
      {
        "t": 492.7,
        "text": "₹3.00",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 492.7,
        "text": "₹5.00",
        "correct": false
      }
    ],
    "revealAt": 505.78,
    "answer": "₹3.00  (0.6 × ₹5)",
    "answerTone": "gold",
    "hold": {
      "start": 499.78,
      "end": 505.78,
      "dur": 6
    }
  },
  {
    "t0": 506.62,
    "kind": "cards",
    "heading": "Put-Call Parity (Same K & Expiry)",
    "cards": [
      {
        "t": 506.62,
        "label": "Left Side",
        "big": "C + PV(K)",
        "sub": "Left Side",
        "tone": "gold",
        "highlight": true,
        "sub2": "Call + PV of Strike",
        "sub2At": 515.12
      },
      {
        "t": 518.74,
        "label": "Right Side",
        "big": "P + S",
        "sub": "Put + Spot Share",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 521.26,
    "kind": "calcSum",
    "heading": "Worked Check · Put-Call Parity",
    "steps": [
      {
        "t": 522.3,
        "text": "Call = ₹7",
        "text2": "C = ₹7 · K = ₹105 (1 yr, 5%)",
        "text2At": 524.24,
        "text3": "C = ₹7 · K = ₹105 (5%) · S = ₹102 → Put?",
        "text3At": 529.44,
        "tone": "neutral"
      },
      {
        "t": 547.28,
        "text": "PV(K) = 105 ÷ 1.05 = ₹100",
        "tone": "teal"
      },
      {
        "t": 553.739,
        "text": "C + PV(K) = 7 + 100 = ₹107",
        "tone": "neutral"
      },
      {
        "t": 557,
        "text": "Put = 107 − 102 = ₹5",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 547.28,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 547.78,
          "k": "1"
        },
        {
          "t": 547.931,
          "k": "0"
        },
        {
          "t": 548.083,
          "k": "5"
        },
        {
          "t": 548.234,
          "k": "÷"
        },
        {
          "t": 548.386,
          "k": "1"
        },
        {
          "t": 548.537,
          "k": "."
        },
        {
          "t": 548.689,
          "k": "0"
        },
        {
          "t": 548.84,
          "k": "5"
        },
        {
          "t": 548.991,
          "k": "+"
        },
        {
          "t": 549.143,
          "k": "7"
        },
        {
          "t": 549.294,
          "k": "-"
        },
        {
          "t": 549.446,
          "k": "1"
        },
        {
          "t": 549.597,
          "k": "0"
        },
        {
          "t": 549.749,
          "k": "2"
        },
        {
          "t": 549.9,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 532.98,
      "end": 546.98,
      "dur": 14,
      "pauseSign": true
    }
  },
  {
    "t0": 560.74,
    "kind": "question",
    "heading": "Check 1 · Moneyness",
    "question": "Quick check on moneyness:",
    "question2": "Spot ₹480, Strike ₹500. Put is?",
    "question2At": 562.66,
    "options": [
      {
        "t": 567.34,
        "text": "In-the-Money (ITM)",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 568.38,
        "text": "Out-of-the-Money (OTM)",
        "correct": false
      }
    ],
    "revealAt": 573.48,
    "answer": "ITM — S < K, IV = ₹20",
    "answerTone": "teal",
    "hold": {
      "start": 569.31,
      "end": 573.31,
      "dur": 4
    }
  },
  {
    "t0": 579.66,
    "kind": "question",
    "heading": "Check 2 · Intrinsic Value",
    "question": "OTM Call @ ₹9. Intrinsic value?",
    "options": [
      {
        "t": 583.66,
        "text": "₹0 (all time value)",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 583.66,
        "text": "₹9",
        "correct": false
      }
    ],
    "revealAt": 589.9,
    "answer": "₹0 — IV never below zero",
    "answerTone": "gold",
    "hold": {
      "start": 585.59,
      "end": 589.59,
      "dur": 4
    }
  },
  {
    "t0": 596.22,
    "kind": "cards",
    "heading": "Chapter 2 · Key Takeaway",
    "cards": [
      {
        "t": 596.22,
        "label": "Puts",
        "big": "Flip S vs K",
        "sub": "ITM: S < K",
        "tone": "teal"
      },
      {
        "t": 597.78,
        "label": "Intrinsic",
        "big": "Floor = ₹0",
        "sub": "Never negative",
        "tone": "gold"
      },
      {
        "t": 600.52,
        "label": "Volatility ↑",
        "big": "Lifts Both",
        "sub": "Calls & puts ↑",
        "tone": "gold",
        "highlight": true
      }
    ]
  }
];
