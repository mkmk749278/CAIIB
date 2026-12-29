window.B07_CHAPTERS = window.B07_CHAPTERS || {};
window.B07_CHAPTERS[4] = [
  {
    "t0": 987.099,
    "kind": "cards",
    "heading": "Next Two Market-Risk Shelves",
    "cards": [
      {
        "t": 990.859,
        "label": "Shelf 2",
        "big": "Listed Shares",
        "sub": "Held for trading (HFT)",
        "tone": "gold"
      },
      {
        "t": 991.559,
        "label": "Shelf 3",
        "big": "Forex & Gold",
        "sub": "Bank-wide open position",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 992.709,
      "end": 995.709,
      "dur": 3.0
    }
  },
  {
    "t0": 995.904,
    "kind": "cards",
    "heading": "Listed Shares (HFT) · Gross Charge",
    "cards": [
      {
        "t": 1000.879,
        "label": "Specific Risk",
        "big": "11.25%",
        "sub": "Company risk (gross)",
        "tone": "gold"
      },
      {
        "t": 1004.599,
        "label": "General Risk",
        "big": "9.00%",
        "sub": "Market risk (gross)",
        "tone": "teal"
      },
      {
        "t": 1009.459,
        "label": "Combined Total",
        "big": "20.25%",
        "sub": "11.25% + 9.00%",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1011.359,
    "kind": "calcSum",
    "heading": "Worked · ₹40 cr Listed Shares (HFT)",
    "steps": [
      {
        "t": 1015.319,
        "text": "Specific: 40 × 0.1125 = ₹4.50 cr",
        "tone": "teal"
      },
      {
        "t": 1021.799,
        "text": "General: 40 × 0.09 = ₹3.60 cr",
        "tone": "teal"
      },
      {
        "t": 1026.259,
        "text": "Total = ₹8.10 cr (20.25%)",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1014.659,
      "presses": [
        {
          "t": 1014.659,
          "k": "4"
        },
        {
          "t": 1016.037,
          "k": "0"
        },
        {
          "t": 1017.415,
          "k": "×"
        },
        {
          "t": 1018.792,
          "k": "0"
        },
        {
          "t": 1020.17,
          "k": "."
        },
        {
          "t": 1021.548,
          "k": "2"
        },
        {
          "t": 1022.926,
          "k": "0"
        },
        {
          "t": 1024.303,
          "k": "2"
        },
        {
          "t": 1025.681,
          "k": "5"
        },
        {
          "t": 1027.059,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1028.819,
    "kind": "trap",
    "heading": "Which Shares Carry Market Risk?",
    "myth": {
      "t": 1034.539,
      "strikeAt": 1039.719,
      "label": "Banking Book (Credit)",
      "big": "Subs / Unlisted",
      "body": "Subsidiaries, associates, JVs, unlisted"
    },
    "truth": {
      "t": 1031.119,
      "label": "Trading Book (Market)",
      "big": "Listed HFT",
      "body": "Listed shares held for trading only"
    }
  },
  {
    "t0": 1042.279,
    "kind": "list",
    "heading": "Forex & Gold · Open Position",
    "items": [
      {
        "t": 1044.519,
        "label": "NOP",
        "body": "Bought − Sold at day's end",
        "body2": "Bought − Sold · Board caps overnight",
        "body2At": 1054.259,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1061.579,
    "kind": "cards",
    "heading": "Forex & Gold · 9% Capital Charge",
    "cards": [
      {
        "t": 1061.579,
        "label": "FX & Gold",
        "big": "100% RW",
        "sub": "9% capital charge",
        "tone": "teal"
      },
      {
        "t": 1070.619,
        "label": "RBI Base",
        "big": "Higher Of",
        "sub": "Limit or Actual",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1077.379,
        "label": "Why Limit?",
        "big": "Full Limit",
        "sub": "Usable tomorrow",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1090.239,
    "kind": "cards",
    "heading": "Quick Figure · Forex Charge",
    "cards": [
      {
        "t": 1093.319,
        "label": "Board Limit",
        "big": "₹80 cr",
        "sub": "Overnight ceiling",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1096.939,
        "label": "Actual Close",
        "big": "₹50 cr",
        "sub": "Open at close",
        "sub2": "Charge before scaling?",
        "sub2At": 1098.099,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1100.849,
      "end": 1106.849,
      "dur": 6.0
    }
  },
  {
    "t0": 1107.024,
    "kind": "calcSum",
    "heading": "Worked · Forex Charge",
    "steps": [
      {
        "t": 1107.024,
        "text": "max(80, 50) = ₹80 cr",
        "tone": "teal"
      },
      {
        "t": 1110.779,
        "text": "80 × 0.09 = ₹7.20 cr",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1110.519,
      "presses": [
        {
          "t": 1110.519,
          "k": "8"
        },
        {
          "t": 1111.002,
          "k": "0"
        },
        {
          "t": 1111.485,
          "k": "×"
        },
        {
          "t": 1111.968,
          "k": "0"
        },
        {
          "t": 1112.45,
          "k": "."
        },
        {
          "t": 1112.933,
          "k": "0"
        },
        {
          "t": 1113.416,
          "k": "9"
        },
        {
          "t": 1113.899,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1115.599,
    "kind": "list",
    "heading": "Forex Nuances & 2027 Shift",
    "items": [
      {
        "t": 1115.599,
        "label": "RW",
        "body": "100% RW",
        "body2": "RWA scales up",
        "body2At": 1126.879,
        "body3": "100% · then scaled up for RWA",
        "body3At": 1135.319,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1136.319,
        "label": "Stacked",
        "body": "On top of credit-risk capital",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1148.759,
    "kind": "cards",
    "heading": "Forex · April 2027 Shift vs Today",
    "cards": [
      {
        "t": 1148.759,
        "label": "Apr 2027",
        "big": "Actual Only",
        "sub": "9% open + gold",
        "tone": "teal"
      },
      {
        "t": 1158.019,
        "label": "Shorthand",
        "big": "Max(L, S)",
        "sub": "Plus gold",
        "tone": "neutral"
      },
      {
        "t": 1167.319,
        "label": "Dec 2026 Rule",
        "big": "Use Higher",
        "sub": "Limit or Actual",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1178.839,
    "kind": "cards",
    "heading": "Turning Charges into Market-Risk RWA",
    "cards": [
      {
        "t": 1178.839,
        "label": "Two Steps",
        "big": "To RWA",
        "sub": "All three classes",
        "tone": "teal"
      },
      {
        "t": 1184.339,
        "label": "Step 1",
        "big": "Scale Up",
        "sub": "Apr 2024 factors",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1191.779,
    "kind": "cards",
    "heading": "Step 1 · Scaling Factors (Apr 2024)",
    "cards": [
      {
        "t": 1191.779,
        "label": "Interest Rate",
        "big": "× 1.2",
        "sub": "Bonds & IR",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1194.719,
        "label": "Equity",
        "big": "× 2.0",
        "sub": "Listed HFT shares",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1196.079,
        "label": "Forex & Gold",
        "big": "× 1.1",
        "sub": "Open positions",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1197.999,
    "kind": "trap",
    "heading": "Step 2 · Capital Charge to RWA",
    "myth": {
      "t": 1214.559,
      "strikeAt": 1221.699,
      "label": "Old Basel I (1 / 9%)",
      "body": "× 11.11 — old study-note factor",
      "body2": "× 11.11 — RBI's old Basel I rule",
      "body2At": 1221.699
    },
    "truth": {
      "t": 1197.999,
      "label": "Current RBI Rule (1 / 8%)",
      "big": "× 12.5",
      "sub": "Scaled Charge × 12.5 = RWA",
      "sub2": "1 ÷ 8% Basel minimum",
      "sub2At": 1204.219,
      "sub3": "Always pick 12.5 if both appear",
      "sub3At": 1222.979
    }
  },
  {
    "t0": 1230.199,
    "kind": "cards",
    "heading": "Calculator Drill · Scaling to RWA",
    "cards": [
      {
        "t": 1233.719,
        "label": "IR Charge",
        "big": "₹1.0 cr",
        "sub": "× 1.2",
        "tone": "gold"
      },
      {
        "t": 1235.659,
        "label": "Equity",
        "big": "₹0.5 cr",
        "sub": "× 2.0",
        "tone": "coral"
      },
      {
        "t": 1237.779,
        "label": "Forex",
        "big": "₹2.0 cr",
        "sub": "× 1.1",
        "sub2": "Market-risk RWA?",
        "sub2At": 1238.959,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1241.499,
      "end": 1253.499,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1253.879,
    "kind": "calcSum",
    "heading": "Worked · Market-Risk RWA",
    "steps": [
      {
        "t": 1253.879,
        "text": "1×1.2 = 1.2 · 0.5×2 = 1.0 · 2×1.1 = 2.2",
        "tone": "teal"
      },
      {
        "t": 1264.259,
        "text": "Scaled total = 4.4 cr",
        "tone": "gold"
      },
      {
        "t": 1270.319,
        "text": "4.4 × 12.5 = ₹55 cr RWA",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1270.319,
      "presses": [
        {
          "t": 1270.319,
          "k": "4"
        },
        {
          "t": 1270.929,
          "k": "."
        },
        {
          "t": 1271.539,
          "k": "4"
        },
        {
          "t": 1272.149,
          "k": "×"
        },
        {
          "t": 1272.759,
          "k": "1"
        },
        {
          "t": 1273.369,
          "k": "2"
        },
        {
          "t": 1273.979,
          "k": "."
        },
        {
          "t": 1274.589,
          "k": "5"
        },
        {
          "t": 1275.199,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1276.499,
    "kind": "cards",
    "heading": "April 2027 Footnote · Market Risk",
    "cards": [
      {
        "t": 1276.499,
        "label": "Current Affairs",
        "big": "Direction",
        "sub": "Not for sums",
        "tone": "neutral"
      },
      {
        "t": 1288.839,
        "label": "Apr 2027 SSA",
        "big": "1.3 · 3.5 · 1.2",
        "sub": "Higher scaling",
        "tone": "teal"
      },
      {
        "t": 1298.759,
        "label": "Specific Risk",
        "big": "0.25%",
        "sub": "Basel aligned",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1307.399,
    "kind": "cards",
    "heading": "April 2027 · CVA & Exam Rule",
    "cards": [
      {
        "t": 1307.399,
        "label": "CVA Risk",
        "big": "Credit Drop",
        "sub": "Derivative value",
        "tone": "teal"
      },
      {
        "t": 1317.239,
        "label": "Separate Rule",
        "big": "Basic CVA",
        "sub": "Own Directions",
        "tone": "gold"
      },
      {
        "t": 1326.299,
        "label": "May/Jun 2027",
        "big": "Today's Rule",
        "sub": "1.2 · 2 · 1.1",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1332.199,
    "kind": "question",
    "heading": "Recap 1 · Listed HFT Shares",
    "question": "Combined capital charge on listed shares (HFT)?",
    "options": [
      {
        "t": 1337.399,
        "text": "11.25%",
        "correct": false
      },
      {
        "t": 1337.399,
        "text": "20.25%",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1343.039,
    "answer": "20.25% (11.25% specific + 9% general)",
    "answerTone": "gold",
    "hold": {
      "start": 1338.829,
      "end": 1342.829,
      "dur": 4.0
    }
  },
  {
    "t0": 1348.599,
    "kind": "question",
    "heading": "Recap 2 · Forex Base",
    "question": "Forex is 9% of what base?",
    "options": [
      {
        "t": 1348.599,
        "text": "Actual only",
        "correct": false
      },
      {
        "t": 1348.599,
        "text": "Higher of Limit or Actual",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 1354.879,
    "answer": "Higher of Board Limit & Actual Open Position",
    "answerTone": "teal",
    "hold": {
      "start": 1350.709,
      "end": 1354.709,
      "dur": 4.0
    }
  },
  {
    "t0": 1358.659,
    "kind": "cards",
    "heading": "Scaling & RWA Lock-In",
    "cards": [
      {
        "t": 1358.659,
        "label": "Shares",
        "big": "20.25%",
        "sub": "Listed HFT",
        "tone": "coral"
      },
      {
        "t": 1361.079,
        "label": "Forex",
        "big": "9% Max",
        "sub": "Limit or Actual",
        "tone": "teal"
      },
      {
        "t": 1365.479,
        "label": "To RWA",
        "big": "× 12.5",
        "sub": "Scale 1.2 · 2 · 1.1",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 1370.949,
      "end": 1371.949,
      "dur": 1.0
    }
  }
];
