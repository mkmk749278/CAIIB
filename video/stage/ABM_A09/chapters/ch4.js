window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[4] = [
  {
    "t0": 1099.63,
    "kind": "calcSum",
    "heading": "Bayes' Theorem: The 1,000-Loan Tree",
    "given": {
      "t": 1099.63,
      "text": "Branch 60% (2% NPA) · DSA 40% (5% NPA)"
    },
    "steps": [
      {
        "t": 1136.69,
        "text": "1,000: 600 Branch · 400 DSA",
        "tone": "neutral"
      },
      {
        "t": 1147.13,
        "text": "NPAs: 12 Branch + 20 DSA = 32",
        "tone": "teal"
      },
      {
        "t": 1179.57,
        "text": "P(DSA|NPA) = 20 ÷ 32 = 62.5%",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1179.57,
      "presses": [
        {
          "t": 1181.79,
          "k": "2"
        },
        {
          "t": 1182.34,
          "k": "0"
        },
        {
          "t": 1182.89,
          "k": "/"
        },
        {
          "t": 1183.44,
          "k": "3"
        },
        {
          "t": 1183.99,
          "k": "2"
        },
        {
          "t": 1184.54,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 1110.13,
        "text": "Branch 2% NPA · DSA 5% NPA",
        "tone": "teal"
      },
      {
        "t": 1119.15,
        "text": "Loan turned NPA — from DSA?",
        "tone": "gold"
      },
      {
        "t": 1129.07,
        "text": "Assume 1,000 loans, two branches",
        "tone": "teal"
      },
      {
        "t": 1159.89,
        "text": "DSA NPAs: 400 × 0.05 = 20",
        "tone": "gold"
      },
      {
        "t": 1169.85,
        "text": "Total NPAs: 12 + 20 = 32",
        "tone": "teal"
      }
    ],
    "beats": [
      1113.94,
      1123.46,
      1130.98,
      1138.92,
      1143.08,
      1149.72,
      1173.02
    ]
  },
  {
    "t0": 1191.53,
    "kind": "calcSum",
    "heading": "Prior → Posterior & Bayes' Formula",
    "given": {
      "t": 1191.53,
      "text": "Prior 40% + NPA → Posterior 62.5%",
      "text2": "Bayes' Theorem: Prior 40% → 62.5%",
      "text2At": 1195.9,
      "text3": "NPA evidence updates prior odds",
      "text3At": 1208.5,
      "text4": "Target branch ÷ All branches",
      "text4At": 1222.07
    },
    "steps": [
      {
        "t": 1225.45,
        "text": "Prior × evidence ÷ all branches",
        "tone": "teal"
      },
      {
        "t": 1237.3,
        "text": "Top: 0.40 × 0.05 = 0.020",
        "tone": "gold"
      },
      {
        "t": 1243.0,
        "text": "Bottom: 0.60 × 0.02 + 0.020 = 0.032",
        "tone": "teal"
      },
      {
        "t": 1250.5,
        "text": "0.020 ÷ 0.032 = 0.625 · same as tree",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1253.71,
      "text": "Given shrinks room · Bayes builds tree",
      "tone": "teal"
    },
    "beats": [
      1195.9,
      1200.2,
      1203.16,
      1208.5,
      1213.79,
      1217.39,
      1222.07,
      1225.45,
      1228.46,
      1232.45,
      1237.3,
      1243.0,
      1246.6,
      1250.5,
      1253.71
    ]
  },
  {
    "t0": 1260.87,
    "kind": "question",
    "heading": "Your Turn: 1,000-Loan Bayes Tree",
    "question": "Branch: 50% @ 4% NPA. DSAs: 50% @ 6% NPA. Given NPA, P(DSA)?",
    "subPrompt": {
      "t": 1272.11,
      "text": "Split 1,000 loans (500 each) and count NPAs"
    },
    "hold": {
      "start": 1281.64,
      "end": 1301.64
    },
    "revealAt": 1301.97,
    "answer": "Branch: 20 NPAs · DSAs: 30 NPAs · Total = 50",
    "answer2": "P(DSA | NPA) = 30 ÷ 50 = 0.60 (60%)",
    "answer2At": 1312.93,
    "answer3": "Higher default rate makes DSAs the main NPA driver",
    "answer3At": 1324.97,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1308.87,
        "text": "500 × 4% = 20 Branch · 500 × 6% = 30 DSA",
        "tone": "teal"
      },
      {
        "t": 1333.65,
        "text": "Tightening DSA underwriting pays off faster",
        "tone": "gold"
      }
    ],
    "beats": [
      1277.02,
      1314.88
    ]
  },
  {
    "t0": 1341.11,
    "kind": "cards",
    "heading": "Combinations (nCr) vs Permutations (nPr)",
    "cards": [
      {
        "t": 1364.71,
        "label": "Order Doesn't Matter",
        "big": "7C3 = 35",
        "sub": "(7×6×5) ÷ (3×2×1) = 210 ÷ 6",
        "sub2": "3-officer credit committee",
        "sub2At": 1397.57,
        "tone": "gold"
      },
      {
        "t": 1400.27,
        "label": "Order Matters",
        "big": "7P3 = 210",
        "sub": "7 × 6 × 5 = 210 ways",
        "sub2": "Chair, Secretary, Treasurer",
        "sub2At": 1413.15,
        "tone": "teal"
      }
    ],
    "subBeats": [
      {
        "t": 1341.11,
        "text": "Pick 3 officers from 7 — same committee either way",
        "tone": "gold"
      },
      {
        "t": 1353.02,
        "text": "Order does not change who sits on the committee",
        "tone": "teal"
      },
      {
        "t": 1378.29,
        "text": "Top: 7 × 6 × 5 = 210 · Bottom: 3 × 2 × 1 = 6",
        "tone": "teal"
      },
      {
        "t": 1389.82,
        "text": "Divide 210 by 6 to get 35 committees",
        "tone": "gold"
      },
      {
        "t": 1418.33,
        "text": "Stop after multiplying top: 7 × 6 × 5 = 210",
        "tone": "teal"
      }
    ],
    "beats": [
      1360.6,
      1372.12,
      1408.96,
      1419.84
    ]
  },
  {
    "t0": 1425.09,
    "kind": "calcSum",
    "heading": "Combinations: 2 Cards, Exactly 1 Ace",
    "given": {
      "t": 1425.09,
      "text": "52 Cards (4 Aces, 48 Others) · Pick 2"
    },
    "steps": [
      {
        "t": 1443.37,
        "text": "Total pairs: 52C2 = (52 × 51) ÷ 2 = 1,326",
        "tone": "neutral"
      },
      {
        "t": 1459.13,
        "text": "Favorable: 4C1 × 48C1 = 4 × 48 = 192",
        "tone": "teal"
      },
      {
        "t": 1474.27,
        "text": "192 ÷ 1,326 = 0.1448 = 32/221",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1474.27,
      "presses": [
        {
          "t": 1478.53,
          "k": "1"
        },
        {
          "t": 1479.03,
          "k": "9"
        },
        {
          "t": 1479.53,
          "k": "2"
        },
        {
          "t": 1480.03,
          "k": "/"
        },
        {
          "t": 1480.53,
          "k": "1"
        },
        {
          "t": 1481.03,
          "k": "3"
        },
        {
          "t": 1481.53,
          "k": "2"
        },
        {
          "t": 1482.03,
          "k": "6"
        },
        {
          "t": 1482.53,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 1434.79,
        "text": "Find P(exactly 1 ace) when picking 2 cards",
        "tone": "gold"
      },
      {
        "t": 1451.65,
        "text": "52 × 51 ÷ 2 = 1,326 total two-card hands",
        "tone": "teal"
      },
      {
        "t": 1467.46,
        "text": "4 × 48 = 192 favorable pairs",
        "tone": "gold"
      }
    ],
    "beats": [
      1439.36,
      1486.74
    ]
  },
  {
    "t0": 1492.87,
    "kind": "question",
    "heading": "Your Turn: At Least One Ace",
    "question": "2 cards from 52. Not exactly 1 ace — AT LEAST 1 ace. Which shortcut?",
    "hold": {
      "start": 1502.38,
      "end": 1512.38
    },
    "revealAt": 1512.61,
    "answer": "Go through None: 48C2 = (48 × 47) ÷ 2 = 1,128",
    "answer2": "1,326 − 1,128 = 198 → 198 ÷ 1,326 = 0.1493",
    "answer2At": 1521.47,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1530.52,
        "text": "198 ÷ 1,326 = 0.1493 (includes 1 or 2 aces)",
        "tone": "teal"
      }
    ],
    "beats": [
      1495.14,
      1498.74,
      1500.86
    ]
  },
  {
    "t0": 1535.61,
    "kind": "question",
    "heading": "Your Turn: Branch Combination Sum",
    "question": "6 files (2 Gold, 4 Housing). Pick 2 at random. P(both are Gold)?",
    "subPrompt": {
      "t": 1544.69,
      "text": "Use combinations: 2C2 ÷ 6C2"
    },
    "hold": {
      "start": 1552.42,
      "end": 1567.42
    },
    "revealAt": 1567.73,
    "answer": "Total 6C2 = 15 · Favorable 2C2 = 1 → 1/15 = 0.0667",
    "answer2": "Same as 2/6 × 1/5 = 2/30 = 1/15",
    "answer2At": 1585.31,
    "answer3": "Combinations work cleanly on any basic calculator",
    "answer3At": 1594.17,
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 1576.85,
        "text": "1 ÷ 15 = 0.0667 (only 1 way to pick both gold)",
        "tone": "teal"
      }
    ],
    "beats": [
      1546.32,
      1579.7
    ]
  }
];
