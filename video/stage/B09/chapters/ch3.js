window.B09_CHAPTERS = window.B09_CHAPTERS || {};
window.B09_CHAPTERS[3] = [
  {
    "t0": 813.206,
    "kind": "cards",
    "heading": "Core Desk Limits",
    "cards": [
      {
        "t": 825.026,
        "label": "1. Sensitivity",
        "big": "PVBP",
        "sub": "0.01% rate move",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 833.566,
        "label": "2. VaR Limit",
        "big": "Bad-Day Cap",
        "sub": "Max loss",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 838.106,
        "label": "3. Stop-Loss",
        "big": "Trigger",
        "sub": "Forces cut",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foot": {
      "t": 815.006,
      "text": "Limits on desk?",
      "text2": "+ Basis-risk in MRPP",
      "text2At": 843.666,
      "tone": "gold"
    },
    "hold": {
      "start": 818.476,
      "end": 822.476,
      "dur": 4.0
    }
  },
  {
    "t0": 847.666,
    "kind": "list",
    "heading": "Mandatory Limits & Approvals",
    "heading2": "Who Approves What?",
    "heading2At": 860.906,
    "items": [
      {
        "t": 852.826,
        "text": "Daily PVBP & VaR mandatory (MTM)",
        "tone": "gold"
      },
      {
        "t": 862.246,
        "text": "Board: overall limits",
        "text2": "RMC: working limits (yearly)",
        "text2At": 865.286,
        "tone": "teal"
      },
      {
        "t": 867.986,
        "text": "Top Mgmt: desk stop-losses",
        "text2": "RMC checks capacity & audit",
        "text2At": 874.906,
        "tone": "gold"
      },
      {
        "t": 888.366,
        "text": "Top Mgmt: 1 bank-wide VaR",
        "text2": "Split by desk · 95–99% conf.",
        "text2At": 901.386,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 897.5,
    "kind": "cards",
    "heading": "Bank-Wide VaR Limit",
    "cards": [
      {
        "t": 897.5,
        "label": "Senior Layer",
        "big": "One Limit",
        "sub": "Under Board mandate",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 903.0,
        "label": "Scope",
        "big": "All Desks",
        "sub": "FX · Gold · Derivatives",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 908.306,
    "kind": "question",
    "heading": "Stop-Loss Breach",
    "question": "Stop-loss ₹1 cr · Loss hits ₹1.10 cr. Next?",
    "subPrompt": {
      "t": 911.746,
      "text": "Down ₹90L vs ₹1 cr cap",
      "text2": "4 PM: ₹1.10 cr (₹10L breach!)",
      "text2At": 916.326
    },
    "revealAt": 929.586,
    "answer": "Middle Office escalates above desk",
    "answer2": "Cut position or senior decides",
    "answer2At": 938.686,
    "answerTone": "coral",
    "hold": {
      "start": 924.306,
      "end": 929.306,
      "dur": 5.0
    }
  },
  {
    "t0": 945.846,
    "kind": "question",
    "heading": "Model Governance",
    "question": "Who validates pricing and VaR models?",
    "subPrompt": {
      "t": 951.726,
      "text": "Pricing & VaR models = ?"
    },
    "revealAt": 957.426,
    "answer": "Never the builders",
    "answer2": "RMC: independent check · annual review",
    "answer2At": 960.206,
    "answerTone": "gold",
    "hold": {
      "start": 953.136,
      "end": 957.136,
      "dur": 4.0
    }
  },
  {
    "t0": 973.326,
    "kind": "cards",
    "heading": "Rates, Stress Tests & Back-Testing",
    "cards": [
      {
        "t": 973.326,
        "label": "Price Check",
        "big": "Market Rates",
        "sub": "Checked independently",
        "sub2": "Rate Reasonability",
        "sub2At": 994.666,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 982.186,
        "label": "Stress Tests",
        "big": "Quarterly",
        "sub": "Both books (ALCO)",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1001.626,
        "label": "VaR + Stress",
        "big": "Back-Tested",
        "sub": "Supplements VaR",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1013.006,
    "kind": "list",
    "heading": "Daily Risk Reports · 5 Qualities",
    "cols": 2,
    "items": [
      {
        "t": 1029.326,
        "text": "1. Timely",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1030.606,
        "text": "2. Accurate",
        "tone": "teal"
      },
      {
        "t": 1033.266,
        "text": "3. Concentrations",
        "tone": "gold"
      },
      {
        "t": 1035.326,
        "text": "4. Commentary",
        "tone": "teal"
      },
      {
        "t": 1036.506,
        "text": "5. Concise",
        "tone": "gold"
      },
      {
        "t": 1042.946,
        "text": "2025: Unranked",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foot": {
      "t": 1019.966,
      "text": "Key qualities for CEO report?",
      "text2": "Late reports cannot stop losses",
      "text2At": 1037.926,
      "tone": "gold"
    },
    "hold": {
      "start": 1024.056,
      "end": 1029.056,
      "dur": 5.0
    }
  },
  {
    "t0": 1053.166,
    "kind": "question",
    "heading": "Quick Check · Model Validation",
    "question": "Coder tested his own model. Enough?",
    "options": [
      {
        "t": 1061.406,
        "text": "Yes — coder knows it",
        "correct": false
      },
      {
        "t": 1063.286,
        "text": "No — must be independent",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1068.166,
    "answer": "No — independent of builders",
    "answer2": "Daily limits · Yearly model review",
    "answer2At": 1082.226,
    "answer3": "Quarterly stress supplements VaR",
    "answer3At": 1087.166,
    "answer4": "Timely, accurate, concise reports",
    "answer4At": 1090.406,
    "answerTone": "gold",
    "hold": {
      "start": 1063.846,
      "end": 1067.846,
      "dur": 4.0
    }
  },
  {
    "t0": 1078.0,
    "kind": "list",
    "heading": "Core Desk Controls",
    "items": [
      {
        "t": 1078.0,
        "text": "Independent validation",
        "tone": "coral"
      },
      {
        "t": 1084.0,
        "text": "Daily MTM & sensitivity",
        "tone": "teal"
      },
      {
        "t": 1091.0,
        "text": "Daily VaR limit checks",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1087.4,
        "text": "Quarterly stress tests",
        "tone": "gold"
      },
      {
        "t": 1090.3,
        "text": "Timely, accurate risk reports",
        "tone": "teal"
      }
    ]
  }
];
