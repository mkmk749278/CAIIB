window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[2] = [
  {
    "t0": 334.2,
    "kind": "cards",
    "heading": "Bank vs Exchange",
    "cards": [
      {
        "t": 338.0,
        "label": "Exchange Future",
        "big": "Transparent",
        "sub": "Open market price",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 342.5,
        "label": "Watch Out",
        "big": "Daily Cash",
        "sub": "Daily moves may pinch",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 348.16,
    "kind": "trap",
    "heading": "What Counts as OTC?",
    "myth": {
      "t": 348.16,
      "label": "OTC = Outside Exchange",
      "body": "Private bank deal — even on screen"
    },
    "truth": {
      "t": 357.36,
      "label": "Rule",
      "body": "Interbank electronic screen is still OTC"
    }
  },
  {
    "t0": 364.08,
    "kind": "cards",
    "heading": "OTC Bank Forward",
    "cards": [
      {
        "t": 365.52,
        "label": "Tailored",
        "big": "$50,000",
        "sub": "Exact 60 days",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 375.0,
        "label": "Counterparty",
        "big": "Default Risk",
        "sub": "One fails, other loses",
        "tone": "coral"
      },
      {
        "t": 384.0,
        "label": "Pricing",
        "big": "Bank Spread",
        "sub": "Included in quote",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 367.5,
        "text": "Tailored bank forward",
        "tone": "gold"
      },
      {
        "t": 378.0,
        "text": "One fails, other loses",
        "tone": "coral"
      },
      {
        "t": 381.4,
        "text": "That is counterparty risk",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 394.38,
    "kind": "cards",
    "heading": "Exchange Future",
    "cards": [
      {
        "t": 394.38,
        "label": "Standardised",
        "big": "Fixed Size",
        "sub": "Easy exit anytime",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 403.2,
        "label": "Clearing House",
        "big": "CCP",
        "sub": "Buyer & seller",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 413.5,
        "label": "Settlement",
        "big": "Cash (₹)",
        "sub": "Zero default",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 418.2,
        "text": "Mostly settled in cash (₹)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 424.86,
    "kind": "question",
    "heading": "Clearing House Safety",
    "question": "How does the CCP keep itself safe?",
    "revealAt": 432.72,
    "answer": "Initial Margin + Extreme Loss Margin",
    "hold": {
      "start": 429.42,
      "end": 432.42,
      "dur": 3.0
    }
  },
  {
    "t0": 441.6,
    "kind": "list",
    "heading": "How the CCP Stays Safe",
    "items": [
      {
        "t": 441.6,
        "text": "1. Daily Mark-to-Market",
        "tone": "teal"
      },
      {
        "t": 452.2,
        "text": "2. Cash settles next day (T+1)",
        "tone": "gold"
      },
      {
        "t": 460.0,
        "text": "3. Forward: end · Future: daily",
        "tone": "teal"
      },
      {
        "t": 466.6,
        "text": "4. Keep margin cash ready",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 449.5,
        "text": "Daily mark-to-market",
        "tone": "teal"
      },
      {
        "t": 457.8,
        "text": "Second officer was right",
        "tone": "gold"
      },
      {
        "t": 462.4,
        "text": "Cash moves every day",
        "tone": "teal"
      },
      {
        "t": 470.0,
        "text": "Keep margin cash ready",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 474.02,
    "kind": "cards",
    "heading": "Going Short · 50 Lots",
    "cards": [
      {
        "t": 481.464,
        "label": "1 Lot",
        "big": "$1,000",
        "sub": "$50,000 = 50 lots",
        "tone": "teal"
      },
      {
        "t": 486.9,
        "label": "Short @ ₹84.50",
        "big": "Sell Future",
        "sub": "Going short",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 495.6,
        "label": "Direction",
        "big": "$ Falls → Gain",
        "sub": "$ rises → loss",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 483.0,
        "text": "$50,000 = 50 lots",
        "tone": "teal"
      },
      {
        "t": 490.6,
        "text": "Selling a future = Going Short",
        "tone": "gold"
      },
      {
        "t": 499.4,
        "text": "Dollar rises → Short loses",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 501.52,
    "kind": "calcSum",
    "heading": "Daily Mark-to-Market · 2 Days",
    "given": {
      "t": 501.52,
      "text": "Short 50 lots ($50,000) at ₹84.50"
    },
    "steps": [
      {
        "t": 502.54,
        "text": "Day 1: ₹84.20 → 30p gain",
        "tone": "teal"
      },
      {
        "t": 508.5,
        "text": "Day 1: 30p × $50,000 = +₹15,000 (T+1)",
        "tone": "teal"
      },
      {
        "t": 516.78,
        "text": "Day 2: ₹84.65 vs ₹84.20 (NOT ₹84.50!)",
        "tone": "coral"
      },
      {
        "t": 532,
        "text": "Day 2: −45p × $50,000 = −₹22,500",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 505.0,
        "text": "Dollar fell 30p → Kaveri gains",
        "tone": "teal"
      },
      {
        "t": 518.6,
        "text": "Reset baseline to Day 1 close!",
        "tone": "coral"
      },
      {
        "t": 526.38,
        "text": "Dollar up 45p → Kaveri pays",
        "tone": "coral"
      },
      {
        "t": 531.95,
        "text": "",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 537.32,
    "kind": "cards",
    "heading": "Did the Hedge Fail?",
    "cards": [
      {
        "t": 537.32,
        "label": "Futures Net",
        "big": "−₹7,500",
        "sub": "+₹15k − ₹22.5k",
        "tone": "coral"
      },
      {
        "t": 547.2,
        "label": "Spot Rate Now",
        "big": "+15 paise",
        "sub": "Above ₹84.50 lock",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 545.5,
        "text": "The hedge did NOT fail",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 554.3,
    "kind": "cards",
    "heading": "Loss and Gain Cancel",
    "cards": [
      {
        "t": 554.3,
        "label": "Export Bill",
        "big": "+₹7,500",
        "sub": "15p × $50,000",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 562.1,
        "label": "Futures Net",
        "big": "−₹7,500",
        "sub": "Offsets the gain",
        "tone": "coral"
      },
      {
        "t": 565.2,
        "label": "Net Result",
        "big": "₹84.50",
        "sub": "Hedge works",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 554.8,
        "text": "15p × $50,000 = +₹7,500 export gain",
        "tone": "teal"
      },
      {
        "t": 565.2,
        "text": "Locked at ₹84.50",
        "tone": "gold"
      },
      {
        "t": 568.7,
        "text": "That is what a hedge does",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 570.7,
    "kind": "calcSum",
    "heading": "Your Turn · Importer MTM",
    "given": {
      "t": 570.7,
      "text": "Long 1 lot ($1,000) at ₹84.50 → ₹84.30"
    },
    "prompt": {
      "t": 580.92,
      "until": 590.24,
      "text": "Pay or receive, and how much? = ?"
    },
    "steps": [
      {
        "t": 590.24,
        "text": "Pays ₹200 (20p × $1,000)",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 583.98,
      "end": 589.98,
      "dur": 6.0
    }
  },
  {
    "t0": 597.92,
    "kind": "cards",
    "heading": "Exchange Takeaways",
    "cards": [
      {
        "t": 597.92,
        "label": "Safety",
        "big": "CCP + MTM",
        "sub": "Standard & cleared",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 602.6,
        "label": "Cash Clock",
        "big": "T+1",
        "sub": "Settled next day",
        "tone": "gold"
      },
      {
        "t": 608.8,
        "label": "Up Next",
        "big": "Side by Side",
        "sub": "Forward vs Future",
        "tone": "teal"
      }
    ]
  }
];
