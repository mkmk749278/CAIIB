window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[2] = [
  {
    "t0": 334.2,
    "kind": "trap",
    "heading": "What Counts as OTC?",
    "myth": {
      "t": 348.16,
      "label": "OTC = Outside Exchange",
      "body": "Private bank deal",
      "body2": "Online bank screen ≠ exchange",
      "body2At": 357.36
    },
    "truth": {
      "t": 359.42,
      "label": "Rule",
      "body": "Interbank screen trade is still OTC"
    },
    "foots": [
      {
        "t": 338.0,
        "text": "Future = transparent price",
        "tone": "teal"
      },
      {
        "t": 342.5,
        "text": "Daily cash moves may pinch",
        "tone": "coral"
      },
      {
        "t": 359.62,
        "text": "Electronic platform ≠ stock exchange",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 364.08,
    "kind": "cards",
    "heading": "OTC vs Exchange",
    "cards": [
      {
        "t": 365.52,
        "label": "OTC",
        "big": "Custom",
        "sub": "$50,000 · 60 days",
        "sub2": "Counterparty risk",
        "sub2At": 375.0,
        "sub3": "Bank spread",
        "sub3At": 384.0,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 394.38,
        "label": "Exchange",
        "big": "CCP Cleared",
        "sub": "Fixed size · Easy exit",
        "sub2": "CCP in middle",
        "sub2At": 403.2,
        "sub3": "Cash · Zero default",
        "sub3At": 417.88,
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 367.6,
        "text": "Tailored bank forward",
        "tone": "gold"
      },
      {
        "t": 378.2,
        "text": "One fails → other loses",
        "tone": "coral"
      },
      {
        "t": 381.6,
        "text": "Counterparty risk",
        "tone": "coral"
      },
      {
        "t": 384.2,
        "text": "Bank rate includes spread",
        "tone": "gold"
      },
      {
        "t": 403.5,
        "text": "CCP stands in middle",
        "tone": "teal"
      },
      {
        "t": 409.56,
        "text": "Buyer to seller · Seller to buyer",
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
    "answer2": "Daily Mark-to-Market",
    "answer2At": 449.6,
    "answer3": "Cash settles next working day (T+1)",
    "answer3At": 452.2,
    "answer4": "Forward: end only · Future: daily",
    "answer4At": 460.0,
    "answer5": "Keeps losses small · Margin cash ready",
    "answer5At": 466.6,
    "foots": [
      {
        "t": 441.6,
        "text": "Every evening: mark-to-market",
        "tone": "teal"
      },
      {
        "t": 457.9,
        "text": "Second officer was right",
        "tone": "gold"
      },
      {
        "t": 462.6,
        "text": "Future: cash moves daily",
        "tone": "teal"
      },
      {
        "t": 470.2,
        "text": "Keep margin cash ready",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 429.42,
      "end": 432.42,
      "dur": 3.0
    }
  },
  {
    "t0": 474.02,
    "kind": "cards",
    "heading": "Going Short · 50 Lots",
    "cards": [
      {
        "t": 481.464,
        "label": "1 USD-INR Lot",
        "big": "$1,000",
        "sub": "Fixed contract size",
        "sub2": "$50,000 = 50 lots",
        "sub2At": 483.0,
        "tone": "teal"
      },
      {
        "t": 486.9,
        "label": "Short at ₹84.50",
        "big": "Sell Future",
        "sub": "Going short",
        "sub2": "$ falls → gain",
        "sub2At": 495.6,
        "sub3": "$ rises → loss",
        "sub3At": 499.3,
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 490.6,
        "text": "Selling a future = Going Short",
        "tone": "gold"
      },
      {
        "t": 495.8,
        "text": "Dollar falls → Short gains",
        "tone": "teal"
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
        "text2": "Day 1: 30p × $50,000 = +₹15,000 (T+1)",
        "text2At": 508.8,
        "tone": "teal"
      },
      {
        "t": 516.78,
        "text": "Day 2: ₹84.65 vs ₹84.20 (NOT ₹84.50!)",
        "tone": "coral"
      },
      {
        "t": 526.38,
        "text": "Day 2: −45p × $50,000 = −₹22,500",
        "tone": "coral"
      },
      {
        "t": 537.32,
        "text": "Net Futures = −₹7,500",
        "text2": "Export Bill = +₹7,500 (15p × $50,000)",
        "text2At": 547.4,
        "text3": "Locked at ₹84.50 — Hedge Works",
        "text3At": 565.3,
        "tone": "gold"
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
        "t": 532.0,
        "text": "45p × $50,000 = ₹22,500 debit",
        "tone": "coral"
      },
      {
        "t": 545.5,
        "text": "The hedge did NOT fail",
        "tone": "gold"
      },
      {
        "t": 554.8,
        "text": "15p × $50,000 = +₹7,500 export gain",
        "tone": "teal"
      },
      {
        "t": 562.1,
        "text": "Futures loss & export gain cancel",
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
    "foots": [
      {
        "t": 597.92,
        "text": "Exchange = CCP + Daily MTM",
        "tone": "teal"
      },
      {
        "t": 602.6,
        "text": "Standard · Cleared · Settled T+1",
        "tone": "gold"
      },
      {
        "t": 608.8,
        "text": "Next: Forward vs Future side by side",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 583.98,
      "end": 589.98,
      "dur": 6.0
    }
  }
];
