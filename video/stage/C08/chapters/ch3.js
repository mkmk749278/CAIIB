window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[3] = [
  {
    "t0": 615.642,
    "kind": "cards",
    "heading": "Spot, Forward & Swap",
    "cards": [
      {
        "t": 617.8,
        "label": "Spot",
        "big": "T+2 Days",
        "sub": "2 working days",
        "tone": "teal"
      },
      {
        "t": 623.0,
        "label": "Forward",
        "big": "1 Deal",
        "sub": "Both sides bound",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 632.422,
        "label": "Swap",
        "big": "2 Deals",
        "sub": "Near + Far leg",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 626.0,
        "text": "Both sides bound on date",
        "tone": "gold"
      },
      {
        "t": 638.8,
        "text": "Forward = 1 deal only",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 641.002,
    "kind": "cards",
    "heading": "Forward vs Future",
    "cards": [
      {
        "t": 641.002,
        "label": "Bank Forward",
        "big": "Delivery",
        "sub": "Real $ & ₹ · Linear payoff",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 650.4,
        "label": "Exchange Future",
        "big": "Cash (₹)",
        "sub": "Difference in ₹ only",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 643.8,
        "text": "Both bound · Linear payoff",
        "tone": "gold"
      },
      {
        "t": 654.2,
        "text": "No physical dollars",
        "tone": "teal"
      },
      {
        "t": 656.2,
        "text": "Difference in ₹ only",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 660.502,
    "kind": "list",
    "heading": "Currency Futures · Specs (1/2)",
    "items": [
      {
        "t": 667.3,
        "text": "NSE launch: 29 Aug 2008",
        "tone": "gold"
      },
      {
        "t": 676.062,
        "text": "7 pairs (4 INR + 3 cross) · Up to 12m",
        "tone": "teal"
      },
      {
        "t": 687.8,
        "text": "Lot: $1,000 · Tick: 0.25 paise",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 669.2,
        "text": "Traded in India since 2008",
        "tone": "gold"
      },
      {
        "t": 684.5,
        "text": "Up to 12 months tenure",
        "tone": "teal"
      },
      {
        "t": 689.5,
        "text": "Tick = 0.25 paise",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 693.0,
    "kind": "list",
    "heading": "Currency Futures · Specs (2/2)",
    "items": [
      {
        "t": 693.582,
        "text": "Expiry: 2 working days prior (NOT last Wed)",
        "tone": "coral"
      },
      {
        "t": 701.5,
        "text": "Final settlement price: FBIL rate",
        "tone": "teal"
      },
      {
        "t": 709.142,
        "text": "Two clocks: MTM T+1 · Final T+2",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 717.332,
      "end": 719.332,
      "dur": 2.0
    },
    "foots": [
      {
        "t": 697.0,
        "text": "Last Wednesday is outdated",
        "tone": "coral"
      },
      {
        "t": 712.6,
        "text": "Final settlement on T+2",
        "tone": "gold"
      },
      {
        "t": 716.0,
        "text": "Two different clocks",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 719.642,
    "kind": "calcSum",
    "heading": "Importer · 20 Lots Long",
    "given": {
      "t": 719.642,
      "text": "Long 20 lots @ ₹84.40",
      "text2": "Long 20 lots @ ₹84.40 · FBIL ₹85.15",
      "text2At": 726.6
    },
    "prompt": {
      "t": 730.942,
      "until": 743.962,
      "text": "Receive or pay, and how much? = ?"
    },
    "steps": [
      {
        "t": 743.962,
        "text": "Dollar rose → Buyer receives",
        "tone": "teal"
      },
      {
        "t": 749.422,
        "text": "₹85.15 − ₹84.40 = ₹0.75 (75p)",
        "tone": "gold"
      },
      {
        "t": 754.182,
        "text": "20 lots = $20,000",
        "text2": "₹0.75 × $20,000 = +₹15,000",
        "text2At": 758.0,
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 723.8,
        "text": "Buying a future = Going Long",
        "tone": "teal"
      },
      {
        "t": 745.8,
        "text": "Dollar rose → Long gains",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 735.662,
      "end": 743.662,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 761.5,
    "kind": "cards",
    "heading": "Hedge Result · Common Slip",
    "cards": [
      {
        "t": 761.5,
        "label": "Import Bill",
        "big": "+₹15,000",
        "sub": "Futures gain pays for it",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 767.7,
        "label": "Common Slip",
        "big": "× 20 Lots",
        "sub": "1,000× off — multiply by $!",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 765.3,
        "text": "Futures gain pays for it",
        "tone": "gold"
      },
      {
        "t": 771.6,
        "text": "₹15 is 1,000× off!",
        "tone": "coral"
      },
      {
        "t": 775.5,
        "text": "Always multiply by DOLLARS",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 777.642,
    "kind": "cards",
    "heading": "Settlement Formulas",
    "cards": [
      {
        "t": 779.862,
        "label": "Long (Buyer)",
        "big": "(Final − Fut)",
        "sub": "× Total Dollars",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 784.762,
        "label": "Short (Seller)",
        "big": "(Fut − Final)",
        "sub": "× Total Dollars",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 789.082,
        "label": "Flat Case",
        "big": "Zero P&L",
        "sub": "Final = Futures",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 797.0,
        "text": "Dec 2025 exam asked all 3 cases",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 802.0,
    "kind": "trap",
    "heading": "Exam Trap · Deal-Day Spot",
    "myth": {
      "t": 804.342,
      "label": "Deal-Day Spot Rate",
      "body": "Use in formula?"
    },
    "truth": {
      "t": 810.0,
      "label": "Distractor!",
      "body": "Use Futures vs FBIL Final"
    },
    "foots": [
      {
        "t": 812.0,
        "text": "Futures vs FBIL only",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 815.702,
    "kind": "timeline",
    "heading": "Basis & Convergence",
    "nodes": [
      {
        "t": 817.4,
        "when": "Before",
        "label": "Basis Gap",
        "big": "Fut ≠ Spot",
        "sub": "Gap = Basis",
        "tone": "gold"
      },
      {
        "t": 825.022,
        "when": "Expiry",
        "label": "Converge",
        "big": "Basis = 0",
        "sub": "Futures = Spot",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 823.0,
        "text": "Futures − Spot = Basis",
        "tone": "gold"
      },
      {
        "t": 830.2,
        "text": "Early exit = basis risk",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 836.0,
    "kind": "cards",
    "heading": "Lot Size Mismatch",
    "cards": [
      {
        "t": 838.782,
        "label": "Fixed Lots",
        "big": "$1,000",
        "sub": "Multiples only",
        "tone": "gold"
      },
      {
        "t": 841.9,
        "label": "$50,500 Bill",
        "big": "50 or 51",
        "sub": "Close hedge, rarely exact",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 847.4,
        "text": "Close hedge, rarely exact",
        "tone": "coral"
      }
    ]
  }
];
