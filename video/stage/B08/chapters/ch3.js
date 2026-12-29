window.B08_CHAPTERS = window.B08_CHAPTERS || {};
window.B08_CHAPTERS[3] = [
  {
    "t0": 892.677,
    "kind": "cards",
    "heading": "Examiner's Twist · Hold Capital Fixed",
    "cards": [
      {
        "t": 899.557,
        "label": "CET1 Fixed",
        "big": "₹1,025 cr",
        "sub": "No fresh capital",
        "tone": "teal"
      },
      {
        "t": 902.357,
        "label": "Tier 1 Fixed",
        "big": "₹1,275 cr",
        "sub": "Push 1 variable",
        "tone": "teal"
      },
      {
        "t": 903.937,
        "label": "Total Fixed",
        "big": "₹1,550 cr",
        "sub": "3 stress pushes",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 909.077,
      "end": 913.077,
      "dur": 4
    }
  },
  {
    "t0": 913.297,
    "kind": "question",
    "heading": "Push 1 · +20% RWA Growth",
    "question": "RWA ₹12,500 cr grows +20% (capital flat)",
    "question2": "Pause: New RWA & all 3 new ratios?",
    "question2At": 922.457,
    "options": [],
    "revealAt": 943.577,
    "answer": "₹15,000 cr · 6.83% / 8.50% / 10.33%",
    "answerTone": "coral",
    "hold": {
      "start": 928.237,
      "end": 943.237,
      "dur": 15,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 922.457,
      "text": "RWA ₹12,500 cr grows +20% (capital flat)"
    }
  },
  {
    "t0": 948.137,
    "kind": "cards",
    "heading": "Push 1 · Minimums Met, CCB Broken",
    "cards": [
      {
        "t": 948.137,
        "label": "New Ratios",
        "big": "6.83 / 8.5 / 10.3",
        "sub": "On ₹15,000 cr RWA",
        "tone": "coral"
      },
      {
        "t": 959.257,
        "label": "Status",
        "big": "CCB Breached",
        "sub": "Mins met · need capital",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 972.967,
      "end": 976.967,
      "dur": 4
    }
  },
  {
    "t0": 977.197,
    "kind": "question",
    "heading": "Push 1 · Rupee Shortfalls (₹15,000 cr)",
    "question": "Bars: 8% CET1 · 9.5% T1 · 11.5% Total",
    "question2": "Pause & run all 3 rupee gaps",
    "question2At": 991.797,
    "subPrompt": {
      "t": 991.797,
      "text": "Bars: 8% CET1 · 9.5% T1 · 11.5% Total"
    },
    "options": [],
    "revealAt": 1009.437,
    "answer": "CET1 ₹175 · T1 ₹150 · Total ₹175 cr",
    "answerTone": "gold",
    "hold": {
      "start": 994.207,
      "end": 1009.207,
      "dur": 15,
      "pauseSign": true
    },
    "subNote": {
      "t": 988.917,
      "text": "Subtract what Godavari holds"
    }
  },
  {
    "t0": 1011.217,
    "kind": "calcSum",
    "heading": "Push 1 · Three Rupee Gaps",
    "steps": [
      {
        "t": 1011.217,
        "text": "CET1: 1,200 − 1,025 = ₹175 cr",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1021.137,
        "text": "Tier 1: 1,425 − 1,275 = ₹150 cr",
        "tone": "teal"
      },
      {
        "t": 1029.737,
        "text": "Total: 1,725 − 1,550 = ₹175 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "startAt": 1011.217,
      "presses": [
        {
          "t": 1011.217,
          "k": "1"
        },
        {
          "t": 1014.373,
          "k": "2"
        },
        {
          "t": 1017.528,
          "k": "0"
        },
        {
          "t": 1020.684,
          "k": "0"
        },
        {
          "t": 1023.839,
          "k": "-"
        },
        {
          "t": 1026.995,
          "k": "1"
        },
        {
          "t": 1030.15,
          "k": "0"
        },
        {
          "t": 1033.306,
          "k": "2"
        },
        {
          "t": 1036.461,
          "k": "5"
        },
        {
          "t": 1039.617,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1041.097,
    "kind": "cards",
    "heading": "Largest Gap Governs · Raise CET1",
    "cards": [
      {
        "t": 1041.097,
        "label": "Decision Rule",
        "big": "₹175 cr CET1",
        "sub": "Largest gap governs",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1049.737,
        "label": "One Raise Fixes All",
        "big": "All 3 Ratios",
        "sub": "CET1 counts in T1 & Total",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1060.657,
    "kind": "cards",
    "heading": "CCB Quarter · 6.83% CET1",
    "cards": [
      {
        "t": 1060.657,
        "label": "Quarter Steps",
        "big": "+0.625% Each",
        "sub": "Starting from 5.5% CET1",
        "tone": "teal"
      },
      {
        "t": 1069.077,
        "label": "6.83% Sits In",
        "big": "3rd Quarter",
        "sub": "> 6.75% to 7.375%",
        "tone": "coral",
        "highlight": true
      }
    ],
    "hold": {
      "start": 1081.777,
      "end": 1086.777,
      "dur": 5
    }
  },
  {
    "t0": 1086.777,
    "kind": "cards",
    "heading": "Inside 3rd Conservation Quarter",
    "cards": [
      {
        "t": 1086.777,
        "label": "Earnings Retained",
        "big": "≥ 60%",
        "sub": "Max dist = 40%",
        "tone": "coral"
      },
      {
        "t": 1096.277,
        "label": "Equity Dividend",
        "big": "₹0 Allowed",
        "sub": "CET1 ≤ 8% closes tap",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1104.417,
    "kind": "question",
    "heading": "Trap Check · Can AT1 Fix CCB?",
    "question": "Can ₹150 cr AT1 fix this buffer gap?",
    "options": [
      {
        "t": 1107.977,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 1109.917,
        "text": "No",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 1115.777,
    "answer": "No.",
    "answer2": "T1 hits 9.5%, CET1 stays 6.83%",
    "answer2At": 1116.717,
    "answer3": "Only CET1 fixes a buffer breach",
    "answer3At": 1124.417,
    "answerTone": "coral",
    "hold": {
      "start": 1111.477,
      "end": 1115.477,
      "dur": 4
    }
  },
  {
    "t0": 1127.677,
    "kind": "question",
    "heading": "Push 2 · +1% Pillar 2 Add-On",
    "question": "Total 12.4% on ₹12,500 cr · +1% Pillar 2 → Enough?",
    "options": [
      {
        "t": 1138.077,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 1144.257,
        "text": "No",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 1150.997,
    "answer": "No.",
    "answerTone": "coral",
    "hold": {
      "start": 1144.777,
      "end": 1150.777,
      "dur": 6
    }
  },
  {
    "t0": 1156.297,
    "kind": "cards",
    "heading": "Push 2 · Pillar 2 Shortfall",
    "cards": [
      {
        "t": 1156.297,
        "label": "New Total Bar",
        "big": "12.5%",
        "sub": "12.4% is 0.1% short",
        "tone": "gold"
      },
      {
        "t": 1160.057,
        "label": "Capital Gap",
        "big": "₹12.5 cr",
        "sub": "0.1% × ₹12,500 cr",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1165.437,
    "kind": "cards",
    "heading": "Pillar 2 · Bank-Specific Bar",
    "cards": [
      {
        "t": 1165.437,
        "label": "Pillar 2 Add-On",
        "big": "Own Bar",
        "sub": "RBI raises bar",
        "tone": "gold"
      },
      {
        "t": 1175.137,
        "label": "Stress Testing",
        "big": "Pre-Breach",
        "sub": "Plausible 2× NPA",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1187.217,
    "kind": "question",
    "heading": "Push 3 · D-SIB Bucket 2",
    "question": "Suppose Godavari is D-SIB Bucket 2.",
    "question2": "How much extra capital, and which layer?",
    "question2At": 1192.037,
    "options": [],
    "revealAt": 1200.277,
    "answer": "+0.4% CET1 → Bar rises to 8.4%",
    "answerTone": "gold",
    "hold": {
      "start": 1195.067,
      "end": 1200.067,
      "dur": 5
    },
    "subPrompt": {
      "t": 1192.037,
      "text": "Suppose Godavari is D-SIB Bucket 2."
    }
  },
  {
    "t0": 1208.897,
    "kind": "question",
    "heading": "Push 3 · D-SIB Shortfall",
    "question": "CET1 8.2% vs 8.4% on ₹12,500 cr RWA",
    "question2": "What is the shortfall in rupees?",
    "question2At": 1215.137,
    "options": [],
    "revealAt": 1223.297,
    "answer": "0.2% × 12,500 = ₹25 crore CET1",
    "answerTone": "coral",
    "hold": {
      "start": 1217.057,
      "end": 1223.057,
      "dur": 6
    },
    "subPrompt": {
      "t": 1215.137,
      "text": "CET1 8.2% vs 8.4% on ₹12,500 cr RWA"
    }
  },
  {
    "t0": 1229.017,
    "kind": "question",
    "heading": "D-SIB Impact on Dividend",
    "question": "z = 0.4% → Zero-dividend floor rises to 8.4% (CET1 8.2%)",
    "options": [],
    "revealAt": 1246.372,
    "answer": "₹0 dividend allowed",
    "answer2": "Same bank & profit — tap closed",
    "answer2At": 1248.217,
    "answerTone": "coral",
    "hold": {
      "start": 1242.197,
      "end": 1246.197,
      "dur": 4
    }
  },
  {
    "t0": 1255.197,
    "kind": "cards",
    "heading": "India's Three D-SIBs (CET1)",
    "cards": [
      {
        "t": 1258.657,
        "label": "SBI",
        "big": "+0.8%",
        "sub": "Highest bucket",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1261.537,
        "label": "HDFC Bank",
        "big": "+0.4%",
        "sub": "Bucket 2",
        "tone": "teal"
      },
      {
        "t": 1264.757,
        "label": "ICICI Bank",
        "big": "+0.2%",
        "sub": "Bucket 1",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1267.217,
    "kind": "cards",
    "heading": "Exam Pairing · Dec 2026",
    "cards": [
      {
        "t": 1267.217,
        "label": "D-SIB Surcharge",
        "big": "CET1 Add-On",
        "sub": "0.8% / 0.4% / 0.2%",
        "tone": "gold"
      },
      {
        "t": 1273.037,
        "label": "Combined Sheet",
        "big": "RWA + Ratios",
        "sub": "Test both together",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1278.897,
    "kind": "question",
    "heading": "Audit Check · Colleague's Sheet",
    "question": "One quick audit check.",
    "question2": "RWA 12,222 · Tier 2 490 · Tier 3 Nil",
    "question2At": 1280.777,
    "question3": "What 3 slips did your colleague make?",
    "question3At": 1293.257,
    "options": [],
    "revealAt": 1307.662,
    "answer": "1. ÷9% not ×12.5 · 2. Uncapped T2 · 3. No T3",
    "answerTone": "coral",
    "hold": {
      "start": 1295.447,
      "end": 1307.447,
      "dur": 12,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 1293.257,
      "text": "RWA 12,222 · Tier 2 490 · Tier 3 Nil"
    }
  },
  {
    "t0": 1317.997,
    "kind": "list",
    "heading": "Three Audit Slips Fixed",
    "items": [
      {
        "t": 1317.997,
        "label": "RWA 12,222",
        "body": "Used ÷9% instead of ×12.5",
        "tone": "coral"
      },
      {
        "t": 1322.197,
        "label": "Tier 2 ₹490",
        "body": "Face value instead of ₹275",
        "tone": "coral"
      },
      {
        "t": 1325.397,
        "label": "Tier 3 Nil",
        "body": "Abolished under Basel III",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1330.837,
    "kind": "question",
    "heading": "Compare All Three Pushes",
    "question": "20% Growth vs +1% Pillar 2 vs D-SIB Bucket 2 → Most capital?",
    "options": [],
    "revealAt": 1353.597,
    "answer": "Growth: ₹175 cr CET1 (vs ₹12.5 & ₹25 cr)",
    "answerTone": "gold",
    "hold": {
      "start": 1343.227,
      "end": 1353.227,
      "dur": 10
    }
  },
  {
    "t0": 1363.737,
    "kind": "cards",
    "heading": "Three-Push Scorecard",
    "cards": [
      {
        "t": 1363.737,
        "label": "20% Growth",
        "big": "₹175 cr",
        "sub": "Largest gap governs",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1368.197,
        "label": "D-SIB (+0.4%)",
        "big": "₹25 cr",
        "sub": "CET1 + dividend",
        "tone": "gold"
      },
      {
        "t": 1373.057,
        "label": "Pillar 2 (+1%)",
        "big": "₹12.5 cr",
        "sub": "Total add-on",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1375.474,
      "end": 1376.474,
      "dur": 1
    }
  }
];
