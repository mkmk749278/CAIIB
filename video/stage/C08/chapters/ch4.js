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
    "hedge": {
      "t": 872.242,
      "text": "Exchange Tool: Interest Rate Future (IRF)",
      "text2": "Short-term rates: T-Bill / MIBOR futures",
      "text2At": 881.8,
      "tone": "gold"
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
    "answer3": "Short gains when prices fall",
    "answer3At": 933.0,
    "answer4": "Buying doubles the loss",
    "answer4At": 938.402,
    "hold": {
      "start": 922.422,
      "end": 926.422,
      "dur": 4.0
    }
  },
  {
    "t0": 940.282,
    "kind": "calcSum",
    "heading": "IRF Hedge · 500 Lots Short",
    "given": {
      "t": 940.282,
      "text": "₹10 cr bonds ÷ ₹2 lakh/lot = 500 lots"
    },
    "steps": [
      {
        "t": 947.062,
        "text": "Short 500 lots @ ₹101.50 → ₹100.25 (−₹1.25)",
        "tone": "teal"
      },
      {
        "t": 963.21,
        "text": "Bond Loss: 1.25% of ₹10 cr = −₹12.50 lakh",
        "tone": "coral"
      },
      {
        "t": 971.482,
        "text": "1 lot gain = ₹1.25 × 2,000 = ₹2,500",
        "text2": "500 lots × ₹2,500 = +₹12.50 lakh",
        "text2At": 983.7,
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 989.822,
      "text": "Loss & Gain Cancel Exactly",
      "tone": "gold"
    },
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
    "kind": "list",
    "heading": "Bond Forwards (2 May 2025)",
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
        "text2": "3. Fund holds G-secs → Approved",
        "text2At": 1077.6,
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1037.4,
        "text": "Pension fund holds G-secs",
        "tone": "teal"
      },
      {
        "t": 1043.2,
        "text": "Does NOT want exchange",
        "tone": "gold"
      },
      {
        "t": 1045.8,
        "text": "Wants private bank deal",
        "tone": "teal"
      },
      {
        "t": 1049.8,
        "text": "RBI allowed from 2 May 2025",
        "tone": "gold"
      },
      {
        "t": 1053.8,
        "text": "Meera checks 3 rules first",
        "tone": "coral"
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
        "label": "May Quote",
        "big": "SCBs & PDs",
        "sub": "No SFB, PB, LAB, RRB",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1091.242,
        "label": "Settlement",
        "big": "CCIL / Cash",
        "sub": "Physical via CCIL",
        "sub2": "Or cash-settled",
        "sub2At": 1100.0,
        "sub3": "Counts for SLR & Repo",
        "sub3At": 1102.6,
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1112.622,
        "text": "Rates rise → Sell IRFs short",
        "tone": "gold"
      },
      {
        "t": 1116.2,
        "text": "Remember: Sell Short for bonds",
        "tone": "coral"
      },
      {
        "t": 1122.5,
        "text": "Next: 4 real RBI rules",
        "tone": "teal"
      }
    ]
  }
];
