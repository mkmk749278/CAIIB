window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[4] = [
  {
    "t0": 1099.63,
    "kind": "calcSum",
    "heading": "Bayes' Theorem: The 1,000-Loan Tree",
    "given": {
      "t": 1099.63,
      "text": "Branch Desk: 60% (2% NPA) · DSAs: 40% (5% NPA) · Find P(DSA | NPA)"
    },
    "steps": [
      {
        "t": 1136.69,
        "text": "Split 1,000 loans: 600 Branch · 400 DSAs",
        "tone": "neutral"
      },
      {
        "t": 1147.13,
        "text": "Branch NPAs: 600 × 0.02 = 12 · DSA NPAs: 400 × 0.05 = 20",
        "tone": "teal"
      },
      {
        "t": 1169.85,
        "text": "Total NPAs = 12 + 20 = 32 bad loans",
        "tone": "neutral"
      },
      {
        "t": 1179.57,
        "text": "P(DSA | NPA) = 20 ÷ 32 = 0.625 (62.5%)",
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
        "text": "Branch 60% at 2% NPA · DSAs 40% at 5% NPA",
        "tone": "teal"
      },
      {
        "t": 1119.15,
        "text": "A random loan turned NPA — did it come from DSA?",
        "tone": "gold"
      },
      {
        "t": 1129.07,
        "text": "Assume 1,000 loans and draw two branches",
        "tone": "teal"
      },
      {
        "t": 1159.89,
        "text": "DSA side: 400 × 0.05 = 20 NPAs",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1191.53,
    "kind": "calcSum",
    "heading": "Prior → Posterior & Bayes' Formula",
    "given": {
      "t": 1191.53,
      "text": "Prior P(DSA) = 40% → New Evidence (NPA) → Posterior = 62.5%"
    },
    "steps": [
      {
        "t": 1217.39,
        "text": "Formula: (Target branch) ÷ (Sum of all branches)",
        "tone": "teal"
      },
      {
        "t": 1232.45,
        "text": "(0.40 × 0.05) ÷ (0.60 × 0.02 + 0.40 × 0.05) = 0.625",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1253.71,
      "text": "Given shrinks the room · Bayes builds a 1,000-loan tree",
      "tone": "teal"
    },
    "subBeats": [
      {
        "t": 1203.16,
        "text": "Prior probability was 40% before the NPA flag",
        "tone": "teal"
      },
      {
        "t": 1213.79,
        "text": "Bayes updates prior odds into 62.5% posterior",
        "tone": "gold"
      },
      {
        "t": 1225.45,
        "text": "Prior times evidence on top · all branches below",
        "tone": "teal"
      },
      {
        "t": 1243.66,
        "text": "Tree and decimal formula both give 0.625",
        "tone": "gold"
      }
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
    ]
  },
  {
    "t0": 1425.09,
    "kind": "calcSum",
    "heading": "Combinations: 2 Cards, Exactly 1 Ace",
    "given": {
      "t": 1425.09,
      "text": "52 Cards (4 Aces, 48 Non-Aces) · Draw 2 at random"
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
        "text": "4 aces × 48 non-aces = 192 favorable pairs",
        "tone": "gold"
      }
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
    ]
  }
];
