window.C09_CHAPTERS = window.C09_CHAPTERS || {};
window.C09_CHAPTERS[4] = [
  {
    "t0": 866.809,
    "kind": "question",
    "heading": "Recall · OTM Expiry",
    "question": "Call expires OTM — who keeps premium?",
    "options": [
      {
        "t": 871.389,
        "text": "Option Seller",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 871.389,
        "text": "Option Buyer",
        "correct": false
      }
    ],
    "revealAt": 876.789,
    "answer": "The Seller keeps premium",
    "answer2": "Why pay premium vs free forward?",
    "answer2At": 878.389,
    "answer3": "Forward locks · Option keeps upside",
    "answer3At": 882.789,
    "answerTone": "gold",
    "hold": {
      "start": 872.549,
      "end": 876.549,
      "dur": 4.0
    }
  },
  {
    "t0": 889.629,
    "kind": "cards",
    "heading": "Two Core Hedging Strategies",
    "cards": [
      {
        "t": 889.629,
        "label": "Protective Put",
        "big": "Asset + Put",
        "sub": "Protective Put",
        "sub2": "Hold asset + buy put",
        "sub2At": 892.929,
        "tone": "teal",
        "highlight": true,
        "sub3": "Caps loss · Keeps upside",
        "sub3At": 896.349
      },
      {
        "t": 903.889,
        "label": "Covered Call",
        "big": "Asset − Call",
        "sub": "Hold asset + sell call",
        "sub2": "Back to Mr. Iqbal",
        "sub2At": 909.709,
        "sub3": "Mr. Iqbal: SELL A CALL!",
        "sub3At": 911.429,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 918.469,
    "kind": "cards",
    "heading": "Sum 5 · Covered Call (Scenario A)",
    "cards": [
      {
        "t": 918.469,
        "label": "Setup",
        "big": "100 Shares",
        "sub": "₹500 · K=520 · P=15",
        "tone": "neutral"
      },
      {
        "t": 928.409,
        "label": "Jump → ₹540",
        "big": "+₹4,000",
        "sub": "Shares jump to ₹540",
        "sub2": "Stock +₹40 / share",
        "sub2At": 931.909,
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 935.029,
        "label": "Short Call",
        "big": "−₹500",
        "sub": "Payoff ₹20 − ₹15",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 942.329,
    "kind": "cards",
    "heading": "Sum 5 · Net Profit & Scenario B",
    "cards": [
      {
        "t": 942.329,
        "label": "Scenario A",
        "big": "+₹3,500",
        "sub": "₹4,000 − ₹500",
        "sub2": "Cap = K − Cost + P",
        "sub2At": 947.929,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 952.129,
        "label": "Scenario B",
        "big": "₹490",
        "sub": "Slip to ₹490",
        "sub2": "−₹1,000 · +₹1,500",
        "sub2At": 955.489,
        "tone": "neutral"
      },
      {
        "t": 961.369,
        "label": "Net Profit",
        "big": "+₹500",
        "sub": "Breakeven ₹485",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 967.749,
    "kind": "list",
    "heading": "RBI · Vanilla vs Structured",
    "items": [
      {
        "t": 967.749,
        "label": "Generic",
        "body": "Overview",
        "body2": "Euro call/put · IR cap/floor",
        "body2At": 973.309,
        "tone": "gold",
        "highlight": true,
        "body3": "Retail: BUY-ONLY",
        "body3At": 983.909
      },
      {
        "t": 986.689,
        "label": "IR Exception",
        "body": "Interest-rate exception",
        "body2": "Buy cap + sell floor",
        "body2At": 989.549,
        "body3": "Collar",
        "body3At": 994.609,
        "body4": "Reverse Collar",
        "body4At": 996.649,
        "body5": "Zero net premium",
        "body5At": 997.949,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1002.089,
    "kind": "cards",
    "heading": "Structured Options · Non-Retail",
    "cards": [
      {
        "t": 1002.089,
        "label": "Barrier",
        "big": "On / Off",
        "sub": "Set price",
        "tone": "coral"
      },
      {
        "t": 1007.069,
        "label": "Digital",
        "big": "Fixed",
        "sub": "Sum or zero",
        "tone": "coral"
      },
      {
        "t": 1012.309,
        "label": "Non-Retail",
        "big": "Only",
        "sub": "Due diligence",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1017.029,
    "kind": "cards",
    "heading": "Barred & Embedded Options",
    "cards": [
      {
        "t": 1017.029,
        "label": "Leveraged",
        "big": "Barred",
        "sub": "Payout > notional",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1024.629,
        "label": "Embedded",
        "big": "Callable / Putable",
        "sub": "Options inside bonds",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1033.749,
    "kind": "question",
    "heading": "Check 1 · Strategies",
    "question": "Covered call caps upside or downside?",
    "options": [
      {
        "t": 1037.849,
        "text": "Caps upside",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1039.209,
        "text": "Caps downside",
        "correct": false
      }
    ],
    "revealAt": 1044.089,
    "answer": "Caps upside at strike",
    "answerTone": "gold",
    "hold": {
      "start": 1039.889,
      "end": 1043.889,
      "dur": 4.0
    }
  },
  {
    "t0": 1049.569,
    "kind": "question",
    "heading": "Check 2 · RBI Retail Rule",
    "question": "Retail user write covered USD call?",
    "options": [
      {
        "t": 1050.389,
        "text": "Yes, if covered",
        "correct": false
      },
      {
        "t": 1050.389,
        "text": "No, buy-only",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 1058.529,
    "answer": "No",
    "answer2": "Covered writing = non-retail",
    "answer2At": 1059.369,
    "answer3": "Retail USD = buy-only",
    "answer3At": 1062.929,
    "answerTone": "coral",
    "hold": {
      "start": 1054.299,
      "end": 1058.299,
      "dur": 4.0
    }
  },
  {
    "t0": 1066.629,
    "kind": "question",
    "heading": "Mixed Check · USD-INR Put",
    "question": "USD-INR Put · K=85 · P=₹1 · S=84",
    "question2": "ITM? Net / $? Exercise early?",
    "question2At": 1074.509,
    "options": [
      {
        "t": 1074.869,
        "text": "1. ITM?",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1076.809,
        "text": "2. Net / $?",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1080.749,
        "text": "3. Early?",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 1087.689,
    "answer": "ITM · Net ₹0 (1−1)",
    "answer2": "No early exercise (European)",
    "answer2At": 1094.069,
    "answerTone": "gold",
    "hold": {
      "start": 1081.409,
      "end": 1087.409,
      "dur": 6.0
    }
  }
];
