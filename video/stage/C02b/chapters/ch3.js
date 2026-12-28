window.C02B_CHAPTERS = window.C02B_CHAPTERS || {};
window.C02B_CHAPTERS[3] = [
  {
    "t0": 399.16,
    "kind": "question",
    "heading": "RBI Liquidity Auctions",
    "questionAt": 401.52,
    "question": "Which corridor window needs zero collateral?",
    "revealAt": 409.28,
    "answer": "SDF at 5.75%",
    "answer2": "Steer weekly call rate back to repo",
    "answer2At": 412.0,
    "answerTone": "teal",
    "hold": {
      "start": 404.94,
      "end": 408.94,
      "dur": 4.0
    }
  },
  {
    "t0": 417.9,
    "kind": "trap",
    "heading": "Revised LMF · 30 Sep 2025",
    "myth": {
      "t": 417.9,
      "label": "Old 2020 Framework",
      "body": "14-day VRR/VRRR main operation",
      "body2": "Discontinued 30 Sep 2025",
      "body2At": 424.2,
      "strikeAt": 429.38
    },
    "truth": {
      "t": 438.4,
      "label": "Transient Liquidity",
      "body": "7-day VRR/VRRR + O/N–14d",
      "tone": "gold"
    }
  },
  {
    "t0": 448.3,
    "kind": "cards",
    "heading": "Notice & Old 0.25% Trap",
    "cards": [
      {
        "t": 448.3,
        "label": "Advance Notice",
        "big": "≥ 1 Day",
        "sub": "Same-day if needed",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 455.12,
        "label": "Ended Feb 2020",
        "big": "0.25% NDTL",
        "sub": "Fixed O/N repo",
        "tone": "coral",
        "strikeAt": 461.9
      }
    ]
  },
  {
    "t0": 464.38,
    "kind": "cards",
    "heading": "e-Kuber · Multiple-Price",
    "cards": [
      {
        "t": 464.38,
        "label": "Platform & Min",
        "big": "e-Kuber",
        "sub": "₹1 cr min bid",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 473.84,
        "label": "Multiple-Price",
        "big": "Own Bid Rate",
        "sub": "Never uniform cut-off",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 480.86,
    "kind": "cards",
    "heading": "VRR vs VRRR · Sort Order",
    "cards": [
      {
        "t": 480.86,
        "label": "VRR (Inject)",
        "body": "Reject ≤ Repo · Highest win",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 491.38,
        "label": "VRRR (Absorb)",
        "body": "Reject ≥ Repo · Lowest win",
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 502.35,
      "end": 505.35,
      "dur": 3.0
    }
  },
  {
    "t0": 505.64,
    "kind": "auction",
    "heading": "VRR · ₹50,000 cr · Repo 6%",
    "rows": [
      {
        "t": 513.6,
        "bank": "Bank A",
        "rate": "6.08%",
        "bid": "₹20,000 cr",
        "fillAt": 544.6,
        "allotFrac": 1.0,
        "allotText": "₹20k @ 6.08%",
        "tone": "gold"
      },
      {
        "t": 518.04,
        "bank": "Bank B",
        "rate": "6.06%",
        "bid": "₹18,000 cr",
        "fillAt": 545.88,
        "allotFrac": 1.0,
        "allotText": "₹18k @ 6.06%",
        "tone": "gold"
      },
      {
        "t": 522.4,
        "bank": "Bank C",
        "rate": "6.04%",
        "bid": "₹24,000 cr",
        "fillAt": 548.84,
        "allotFrac": 0.5,
        "allotText": "₹12k (50%)",
        "tone": "teal"
      },
      {
        "t": 526.88,
        "bank": "Bank D",
        "rate": "6.00%",
        "bid": "₹10,000 cr",
        "rejectAt": 537.62,
        "status": "REJECTED"
      }
    ],
    "prompt": {
      "t": 530.14,
      "until": 537.62,
      "text": "Which bank is rejected outright?"
    },
    "hold": {
      "start": 532.34,
      "end": 537.34,
      "dur": 5.0
    }
  },
  {
    "t0": 557.62,
    "kind": "cards",
    "heading": "Multiple-Price · Own Bid Rate",
    "cards": [
      {
        "t": 559.44,
        "label": "Bank A Pays",
        "big": "6.08%",
        "sub": "Own bid, not 6.04%",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 562.88,
        "label": "Bank B Pays",
        "big": "6.06%",
        "sub": "Own bid, not 6.04%",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 568.44,
    "kind": "cards",
    "heading": "Two Statement Traps",
    "cards": [
      {
        "t": 572.08,
        "label": "Trap 1",
        "body": "Multiple → Uniform price",
        "tone": "coral"
      },
      {
        "t": 576.42,
        "label": "Trap 2",
        "body": "VRR & VRRR sort flipped",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 580.62,
    "kind": "cards",
    "heading": "Durable Tools & TCCFM",
    "cards": [
      {
        "t": 584.6,
        "label": "1",
        "big": "OMOs",
        "sub": "Outright G-Secs",
        "tone": "gold"
      },
      {
        "t": 586.08,
        "label": "2",
        "big": "LT VRR",
        "sub": "> 14 days",
        "tone": "gold"
      },
      {
        "t": 590.42,
        "label": "3",
        "big": "FX Swaps",
        "sub": "Forex auctions",
        "tone": "teal"
      },
      {
        "t": 591.88,
        "label": "4 Nov 2026",
        "big": "TCCFM",
        "sub": "Meets quarterly",
        "tone": "teal",
        "highlightAt": 601.22,
        "highlightTone": "gold"
      }
    ]
  },
  {
    "t0": 603.3,
    "kind": "question",
    "heading": "Auction Check 1",
    "question": "In VRRR absorption, which bids win first?",
    "options": [
      {
        "t": 608.14,
        "text": "Highest bids",
        "correct": false
      },
      {
        "t": 609.32,
        "text": "Lowest bids",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 615.18,
    "answer": "Lowest bids — RBI pays less interest",
    "answerTone": "teal",
    "hold": {
      "start": 610.93,
      "end": 614.93,
      "dur": 4.0
    }
  },
  {
    "t0": 620.2,
    "kind": "question",
    "heading": "Auction Check 2",
    "question": "Name the three durable liquidity tools.",
    "revealAt": 628.12,
    "answer": "OMOs · Long-term VRR/VRRR · FX Swaps",
    "answerTone": "gold",
    "hold": {
      "start": 622.92,
      "end": 627.92,
      "dur": 5.0
    }
  },
  {
    "t0": 635.58,
    "kind": "cards",
    "heading": "Auction Summary",
    "cards": [
      {
        "t": 635.58,
        "label": "Transient",
        "big": "7-Day",
        "sub": "VRR & VRRR",
        "tone": "gold"
      },
      {
        "t": 638.98,
        "label": "Multiple-Price",
        "big": "Hi / Lo",
        "sub": "VRR hi · VRRR lo",
        "tone": "teal",
        "highlight": true
      }
    ]
  }
];
