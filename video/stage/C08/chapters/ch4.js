window.C08_CHAPTERS = window.C08_CHAPTERS || {};
window.C08_CHAPTERS[4] = [
  {
    "t0": 855.082,
    "kind": "seesaw",
    "heading": "The Bond See-Saw",
    "tiltAt": 865.722,
    "left": {
      "t": 862.642,
      "label": "Interest Rates",
      "big": "RISE ↑",
      "tone": "coral"
    },
    "right": {
      "t": 868.162,
      "label": "Bond Price",
      "big": "FALLS ↓",
      "tone": "teal"
    },
    "foots": [
      {
        "t": 858.2,
        "text": "Meera holds ₹10 cr G-secs",
        "tone": "teal"
      },
      {
        "t": 869.8,
        "text": "Rate jump hurts bond book",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 872.242,
    "kind": "cards",
    "heading": "Exchange Rate Tools",
    "cards": [
      {
        "t": 872.242,
        "label": "Bond Rates",
        "big": "IRF",
        "sub": "Interest Rate Future",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 881.8,
        "label": "Short-Term",
        "big": "T-Bill / MIBOR",
        "sub": "Short-rate futures",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 889.242,
    "kind": "list",
    "heading": "IRF · Key Dates & Lot Size",
    "items": [
      {
        "t": 892.922,
        "text": "June 2003 — First IRF launch",
        "tone": "gold"
      },
      {
        "t": 897.362,
        "text": "Jan 2014 — Cash-settled 10-yr IRF",
        "tone": "teal"
      },
      {
        "t": 902.122,
        "text": "June 2015 — 6-yr & 13-yr IRFs",
        "tone": "gold"
      },
      {
        "t": 903.885,
        "text": "1 IRF Lot = ₹2 lakh (2,000 × ₹100)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 910.562,
    "kind": "question",
    "heading": "Protecting a Bond Book",
    "question": "Own ₹10 cr bonds. Rates rise. Action?",
    "question2": "Rates rise → bonds fall. Buy or sell IRFs?",
    "question2At": 913.8,
    "options": [
      {
        "t": 919.482,
        "text": "Buy IRFs",
        "correct": false
      },
      {
        "t": 921.302,
        "text": "Sell IRFs Short",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 926.782,
    "answer": "Sell Short",
    "answer2": "Rates up → bond & IRF prices fall",
    "answer2At": 928.6,
    "hold": {
      "start": 922.422,
      "end": 926.422,
      "dur": 4.0
    }
  },
  {
    "t0": 933.0,
    "kind": "cards",
    "heading": "Why Sell Short?",
    "cards": [
      {
        "t": 933.0,
        "label": "Sell Short",
        "big": "Gains ↑",
        "sub": "When bond prices fall",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 938.402,
        "label": "Buying IRFs",
        "big": "2× Loss",
        "sub": "Doubles the loss",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 940.282,
    "kind": "calcSum",
    "heading": "IRF Hedge · Bond Loss",
    "given": {
      "t": 940.282,
      "text": "₹10 cr bonds ÷ ₹2 lakh/lot = 500 lots"
    },
    "steps": [
      {
        "t": 947.062,
        "text": "Short 500 lots @ ₹101.50",
        "tone": "teal"
      },
      {
        "t": 954.0,
        "text": "Rates rise → both fall to ₹100.25 (−₹1.25)",
        "tone": "coral"
      },
      {
        "t": 963.21,
        "text": "Bond Loss: 1.25% of ₹10 cr = −₹12.50 lakh",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 971.482,
    "kind": "calcSum",
    "heading": "IRF Hedge · Futures Gain",
    "given": {
      "t": 971.482,
      "text": "1 IRF lot = 2,000 bonds of ₹100"
    },
    "steps": [
      {
        "t": 974.5,
        "text": "1 lot gain = ₹1.25 × 2,000 = ₹2,500",
        "tone": "teal"
      },
      {
        "t": 983.22,
        "text": "500 lots × ₹2,500 = +₹12.50 lakh",
        "tone": "gold"
      },
      {
        "t": 989.0,
        "text": "Loss & Gain Cancel Exactly",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 990.712,
      "end": 992.712,
      "dur": 2.0
    }
  },
  {
    "t0": 992.967,
    "kind": "calcSum",
    "heading": "Duration-Weighted IRF Lots",
    "given": {
      "t": 1003.142,
      "text": "Bonds ₹10 cr (MD 4.5) · IRF ₹2L (MD 7.5)"
    },
    "prompt": {
      "t": 1010.2,
      "until": 1017.822,
      "text": "More lots or fewer lots? = ?"
    },
    "steps": [
      {
        "t": 1017.822,
        "text": "Fewer — IRF moves more per rate change",
        "tone": "teal"
      },
      {
        "t": 1022.4,
        "text": "(Bond Val × MD) ÷ (IRF Val × MD)",
        "text2": "(₹10 cr × 4.5) ÷ (₹2L × 7.5) = 300 lots",
        "text2At": 1027.142,
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1008.2,
        "text": "IRF moves more per rate move",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1012.472,
      "end": 1017.472,
      "dur": 5.0
    }
  },
  {
    "t0": 1033.522,
    "kind": "cards",
    "heading": "New Tool · Bond Forwards",
    "cards": [
      {
        "t": 1037.4,
        "label": "Client Need",
        "big": "OTC Deal",
        "sub": "Pension fund holds G-secs",
        "tone": "teal"
      },
      {
        "t": 1045.8,
        "label": "RBI Launch",
        "big": "2 May 2025",
        "sub": "Private bank forward allowed",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1043.0,
        "text": "Does NOT want exchange",
        "tone": "gold"
      },
      {
        "t": 1049.6,
        "text": "Allowed from 2 May 2025",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1055.0,
    "kind": "list",
    "heading": "Bond Forwards · 3 Rules",
    "items": [
      {
        "t": 1058.422,
        "text": "1. Dated G-sec only (NO T-Bills)",
        "tone": "gold"
      },
      {
        "t": 1066.942,
        "text": "2. Non-retail client only",
        "tone": "teal"
      },
      {
        "t": 1074.182,
        "text": "3. Sell forward = hedge held bonds",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1077.5,
        "text": "Fund holds G-secs → Approved",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1080.062,
    "kind": "cards",
    "heading": "Bond Forward Rules",
    "cards": [
      {
        "t": 1081.762,
        "label": "Quote",
        "big": "SCBs & PDs",
        "sub": "No SFB/PB/LAB/RRB",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1091.242,
        "label": "Settle",
        "big": "CCIL / Cash",
        "sub": "Physical or cash",
        "tone": "teal"
      },
      {
        "t": 1102.6,
        "label": "Counts",
        "big": "SLR & Repo",
        "sub": "Eligible",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1099.8,
        "text": "Or cash-settled",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1112.622,
    "kind": "cards",
    "heading": "Bond Hedge Takeaway",
    "cards": [
      {
        "t": 1112.622,
        "label": "Rates Rise",
        "big": "Sell Short",
        "sub": "Short IRFs to protect bonds",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1122.5,
        "label": "Up Next",
        "big": "4 RBI Rules",
        "sub": "Real desk compliance",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1116.0,
        "text": "Remember: Sell Short for bonds",
        "tone": "coral"
      }
    ]
  }
];
