window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[3] = [
  {
    "t0": 615.642,
    "kind": "cards",
    "heading": "Forward vs Future",
    "cards": [
      {
        "t": 620.342,
        "label": "Bank Forward",
        "big": "Delivery",
        "sub": "1 deal · Real $ & ₹",
        "sub2": "Both bound · Linear payoff",
        "sub2At": 644.0,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 641.002,
        "label": "Exchange Future",
        "big": "Cash (₹)",
        "sub": "No dollars change hands",
        "sub2": "Difference in ₹ only",
        "sub2At": 656.3,
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 617.8,
        "text": "Spot settles in 2 working days",
        "tone": "teal"
      },
      {
        "t": 626.3,
        "text": "Forward: both sides bound on date",
        "tone": "gold"
      },
      {
        "t": 632.422,
        "text": "Swap = 2 deals (near + far)",
        "tone": "gold"
      },
      {
        "t": 639.0,
        "text": "Forward = 1 deal only",
        "tone": "teal"
      },
      {
        "t": 650.4,
        "text": "Symmetric gains/losses = Linear payoff",
        "tone": "gold"
      },
      {
        "t": 654.2,
        "text": "Future: no physical dollars",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 660.502,
    "kind": "list",
    "heading": "Currency Futures · Specs",
    "cols": 2,
    "items": [
      {
        "t": 670.942,
        "text": "NSE launch: 29 Aug 2008",
        "tone": "gold"
      },
      {
        "t": 676.062,
        "text": "7 pairs (4 INR + 3 cross)",
        "text2": "Up to 12 months tenure",
        "text2At": 684.6,
        "tone": "teal"
      },
      {
        "t": 687.8,
        "text": "Lot $1,000",
        "text2": "Lot $1,000 · Tick 0.25p",
        "text2At": 689.7,
        "tone": "gold"
      },
      {
        "t": 693.582,
        "text": "Expiry: 2 working days prior",
        "text2": "NOT last Wednesday!",
        "text2At": 697.1,
        "tone": "coral"
      },
      {
        "t": 707.662,
        "text": "Final price: FBIL rate",
        "tone": "teal"
      },
      {
        "t": 709.142,
        "text": "MTM: T+1",
        "text2": "MTM: T+1 · Final: T+2",
        "text2At": 712.8,
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 667.3,
        "text": "NSE Currency Futures Sheet",
        "tone": "gold"
      },
      {
        "t": 716.0,
        "text": "Two clocks: T+1 and T+2",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 717.332,
      "end": 719.332,
      "dur": 2.0
    }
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
      },
      {
        "t": 761.5,
        "text": "Import bill costs ₹15,000 more",
        "tone": "coral"
      },
      {
        "t": 765.3,
        "text": "Futures gain pays for it",
        "tone": "gold"
      },
      {
        "t": 767.7,
        "text": "Common slip: × 20 lots",
        "tone": "coral"
      },
      {
        "t": 771.8,
        "text": "Gives ₹15 — 1,000× off!",
        "tone": "coral"
      },
      {
        "t": 775.6,
        "text": "Always multiply by DOLLARS",
        "tone": "coral"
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
      }
    ],
    "foots": [
      {
        "t": 789.082,
        "text": "Final = Futures → Zero P&L",
        "tone": "teal"
      },
      {
        "t": 797.0,
        "text": "Dec 2025 exam asked all 3 cases",
        "tone": "gold"
      },
      {
        "t": 804.342,
        "text": "Deal-day spot rate given too?",
        "tone": "coral"
      },
      {
        "t": 810.0,
        "text": "Spot on deal day = DISTRACTOR",
        "tone": "coral"
      },
      {
        "t": 812.3,
        "text": "Use ONLY Futures vs FBIL Final",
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
        "sub2": "Early exit = basis risk",
        "sub2At": 832.4,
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
        "text": "Gap shrinks to 0 = Convergence",
        "tone": "teal"
      },
      {
        "t": 838.782,
        "text": "Fixed $1,000 lots only",
        "tone": "gold"
      },
      {
        "t": 841.9,
        "text": "$50,500 bill → 50 or 51 lots",
        "tone": "coral"
      },
      {
        "t": 847.5,
        "text": "Close hedge, rarely exact",
        "tone": "coral"
      }
    ]
  }
];
