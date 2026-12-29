window.CR_CHAPTERS = window.CR_CHAPTERS || {};
window.CR_CHAPTERS[4] = [
  {
    "t0": 681.5,
    "kind": "question",
    "heading": "2:30 · Investment Buckets",
    "question": "Keep / Keep or Sell / Other. Name the 3 buckets?",
    "hold": {
      "start": 694.23,
      "end": 702.23,
      "dur": 8.0
    },
    "revealAt": 702.54,
    "answer": "HTM · AFS · FVTPL (+ HFT drawer)",
    "foots": [
      {
        "t": 682.81,
        "text": "Classify on day one",
        "tone": "gold"
      },
      {
        "t": 687.79,
        "text": "Keep, or also sell?",
        "tone": "teal"
      },
      {
        "t": 706.13,
        "text": "HFT drawer inside FVTPL",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 710.46,
    "kind": "cards",
    "heading": "Where Price Moves Show Up",
    "cards": [
      {
        "t": 713.04,
        "label": "HTM",
        "big": "Nowhere",
        "sub": "Amortised cost",
        "tone": "neutral"
      },
      {
        "t": 714.84,
        "label": "AFS",
        "big": "Reserve",
        "sub": "AFS Reserve",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 717.1,
        "label": "FVTPL",
        "big": "Profit & Loss",
        "sub": "Immediate P&L",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 720.16,
    "kind": "question",
    "heading": "Reclassifying Buckets",
    "question": "Can a bank switch buckets later?",
    "hold": {
      "start": 723.64,
      "end": 727.64,
      "dur": 4.0
    },
    "revealAt": 727.86,
    "answer": "Almost never · Board + RBI approval",
    "answer2At": 735.02,
    "answer2": "HTM sale cap: 5% per year",
    "foots": [
      {
        "t": 729.29,
        "text": "Needs Board + RBI approval",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 738.14,
    "kind": "calcSum",
    "heading": "Portfolio Stop-Loss Limit",
    "given": {
      "t": 738.14,
      "text": "1 bp = ₹5 lakh · Stop-loss = ₹2 crore"
    },
    "prompt": {
      "t": 747.7,
      "until": 765.56,
      "text": "Stop-loss triggers at how many bps?"
    },
    "hold": {
      "start": 751.11,
      "end": 765.11,
      "dur": 14.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 765.56,
        "text": "200 lakh ÷ 5 lakh = 40 bps",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 740.05,
        "text": "Whole bond portfolio",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 768.98,
    "kind": "question",
    "heading": "3:00 · Forward vs Future",
    "question": "Exact date (19 March): Forward or Future?",
    "hold": {
      "start": 776.42,
      "end": 781.42,
      "dur": 5.0
    },
    "revealAt": 781.64,
    "answer": "Forward — tailored OTC",
    "answer2At": 785.32,
    "answer2": "Future = fixed size · daily MTM",
    "foots": [
      {
        "t": 770.11,
        "text": "Exact date: 19 March",
        "tone": "teal"
      },
      {
        "t": 782.81,
        "text": "Custom-made like a shirt",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 790.62,
    "kind": "question",
    "heading": "Interest Rate Swap Hedge",
    "question": "Fixed bonds, fear rising rates: pay or receive fixed?",
    "hold": {
      "start": 799.93,
      "end": 806.93,
      "dur": 7.0
    },
    "revealAt": 807.12,
    "answer": "Pay Fixed · Receive Floating",
    "foots": [
      {
        "t": 792.29,
        "text": "Fixed bonds · fear rate rise",
        "tone": "coral"
      },
      {
        "t": 796.59,
        "text": "Pay fixed or receive fixed?",
        "tone": "gold"
      },
      {
        "t": 810.05,
        "text": "Swap gains offset bond loss",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 814.0,
    "kind": "cards",
    "heading": "Forward Rate Agreement (FRA)",
    "cards": [
      {
        "t": 821.76,
        "label": "Bought FRA",
        "big": "₹25 cr · 91d",
        "sub": "Agreed rate = 6.3%",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 817.29,
        "text": "Bought FRA vs rate rise",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 825.84,
    "kind": "question",
    "heading": "FRA Direction",
    "question": "Market = 7.3% vs Agreed = 6.3%. Who pays whom?",
    "hold": {
      "start": 830.54,
      "end": 837.54,
      "dur": 7.0
    },
    "revealAt": 837.72,
    "answer": "Seller pays Buyer (us)"
  },
  {
    "t0": 842.7,
    "kind": "calcSum",
    "heading": "FRA Step 1 · Plain Difference",
    "given": {
      "t": 842.7,
      "text": "₹25 cr · Rate diff = 1% · 91 days (365-day year)"
    },
    "prompt": {
      "t": 844.6,
      "until": 873.04,
      "text": "Plain difference (₹) = ?"
    },
    "hold": {
      "start": 847.83,
      "end": 872.83,
      "dur": 25.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 873.04,
        "text": "₹25 lakh × 91 ÷ 365 ≈ ₹6.23 lakh",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 844.75,
        "text": "1% × ₹25 cr × 91/365",
        "tone": "gold"
      },
      {
        "t": 877.97,
        "text": "Plain diff ≈ ₹6.23 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 880.62,
    "kind": "question",
    "heading": "FRA Step 2 · Discounting",
    "question": "Paid upfront today. Discount by which rate?",
    "hold": {
      "start": 886.1,
      "end": 892.1,
      "dur": 6.0
    },
    "revealAt": 892.32,
    "answer": "Market rate: 7.3%"
  },
  {
    "t0": 894.98,
    "kind": "calcSum",
    "heading": "FRA Final Settlement",
    "given": {
      "t": 894.98,
      "text": "91d discount = 7.3% × 91 ÷ 365 = 1.82%"
    },
    "steps": [
      {
        "t": 899.72,
        "text": "₹6.23 lakh ÷ 1.0182 ≈ ₹6.12 lakh",
        "tone": "gold"
      }
    ]
  }
];
