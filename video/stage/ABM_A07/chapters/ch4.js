window.ABM_A07_CHAPTERS = window.ABM_A07_CHAPTERS || {};
window.ABM_A07_CHAPTERS[4] = [
  {
    "t0": 1115.62,
    "kind": "cards",
    "heading": "Merging Two Groups · Combined SD",
    "cards": [
      {
        "t": 1115.62,
        "label": "Part 1",
        "big": "Within-Group",
        "sub": "Spread inside each group",
        "tone": "teal"
      },
      {
        "t": 1126.5,
        "label": "Part 2",
        "big": "Between-Group",
        "sub": "Gap between group means",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1121.0,
        "text": "Shift and scale: one group",
        "tone": "teal"
      },
      {
        "t": 1130.4,
        "text": "Within-group + between-group spread",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1136.24,
    "kind": "cards",
    "heading": "Combined SD · Equal Groups (10 & 10)",
    "cards": [
      {
        "t": 1136.24,
        "label": "Team 1 (n = 10)",
        "big": "x̄₁ = 4, σ₁ = 3",
        "sub": "Files per hour",
        "tone": "teal"
      },
      {
        "t": 1143.5,
        "label": "Team 2 (n = 10)",
        "big": "x̄₂ = 8, σ₂ = 3",
        "sub": "Find combined SD (20 clerks)",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1137.9,
        "text": "Equal sizes: n₁ = n₂ = 10",
        "tone": "teal"
      },
      {
        "t": 1148.0,
        "text": "Target: Combined SD of 20",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1151.98,
    "kind": "calcSum",
    "heading": "Combined SD · Equal Groups Solution",
    "given": {
      "t": 1151.98,
      "text": "Combined mean x̄ = (4 + 8) ÷ 2 = 6"
    },
    "steps": [
      {
        "t": 1158.0,
        "text": "Within variance: 3² = 9",
        "tone": "teal"
      },
      {
        "t": 1164.0,
        "text": "Between gap: d² = 2² = 4 → 9 + 4 = 13",
        "tone": "teal"
      },
      {
        "t": 1173.0,
        "text": "Combined SD = √13 = 3.61",
        "tone": "gold"
      },
      {
        "t": 1179.5,
        "text": "Trap: answer is 3.61, NOT 3",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1167.7,
        "text": "Combined variance = 9 + 4 = 13",
        "tone": "teal"
      },
      {
        "t": 1174.55,
        "text": "Combined SD = √13 = 3.61",
        "tone": "gold"
      },
      {
        "t": 1183.35,
        "text": "Different means widen total spread",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1187.56,
    "kind": "calcSum",
    "heading": "Unequal Groups · Step 1 Combined Mean",
    "given": {
      "t": 1187.56,
      "text": "40 loans (x̄=10, σ=3) & 60 loans (x̄=15, σ=4)"
    },
    "steps": [
      {
        "t": 1198.0,
        "text": "Weight each group by its size (n₁, n₂)",
        "tone": "teal"
      },
      {
        "t": 1209.0,
        "text": "40 × 10 = 400  |  60 × 15 = 900",
        "tone": "teal"
      },
      {
        "t": 1216.5,
        "text": "Combined Mean = 1,300 ÷ 100 = 13L",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1199.4,
        "text": "Group 1: 40 loans · Group 2: 60",
        "tone": "teal"
      },
      {
        "t": 1211.7,
        "text": "Step 1: Combined mean",
        "tone": "gold"
      },
      {
        "t": 1213.55,
        "text": "40 × 10 = 400",
        "tone": "teal"
      },
      {
        "t": 1219.05,
        "text": "Combined mean = 1,300 ÷ 100 = 13",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1222.44,
    "kind": "cards",
    "heading": "Unequal Groups · Step 2 (σ² + d²)",
    "cards": [
      {
        "t": 1222.44,
        "label": "40 Loans: Own Var",
        "big": "σ₁² = 9",
        "sub": "Mean 10 is 3 from 13",
        "tone": "teal"
      },
      {
        "t": 1231.0,
        "label": "40 Loans: Total",
        "big": "9 + 9 = 18",
        "sub": "d₁² = 3² = 9 → 18",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 1239.5,
        "label": "60 Loans: Own Var",
        "big": "σ₂² = 16",
        "sub": "Mean 15 is 2 from 13",
        "tone": "gold"
      },
      {
        "t": 1247.5,
        "label": "60 Loans: Total",
        "big": "16 + 4 = 20",
        "sub": "d₂² = 2² = 4 → 20",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1233.2,
        "text": "d₁ = 10 − 13 = −3 → d₁² = 9",
        "tone": "teal"
      },
      {
        "t": 1240.4,
        "text": "Group 1 total: 9 + 9 = 18",
        "tone": "gold"
      },
      {
        "t": 1243.15,
        "text": "Now Group 2: 60 loans",
        "tone": "teal"
      },
      {
        "t": 1244.9,
        "text": "Group 2 variance: 4² = 16",
        "tone": "gold"
      },
      {
        "t": 1252.9,
        "text": "Group 2 total: 16 + 4 = 20",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1255.32,
    "kind": "calcSum",
    "heading": "Unequal Groups · Step 3 Combined SD",
    "given": {
      "t": 1255.32,
      "text": "40 loans → 18  |  60 loans → 20"
    },
    "steps": [
      {
        "t": 1261.5,
        "text": "40 × 18 = 720  |  60 × 20 = 1,200",
        "tone": "teal"
      },
      {
        "t": 1270.0,
        "text": "Total = 1,920 → Var = 1,920 ÷ 100 = 19.2",
        "tone": "gold"
      },
      {
        "t": 1279.0,
        "text": "Combined SD = √19.2 = 4.38L",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1263.65,
        "text": "40 × 18 = 720",
        "tone": "gold"
      },
      {
        "t": 1266.65,
        "text": "60 × 20 = 1,200",
        "tone": "teal"
      },
      {
        "t": 1273.75,
        "text": "Combined variance = 1,920 ÷ 100 = 19.2",
        "tone": "gold"
      },
      {
        "t": 1280.3,
        "text": "Combined SD = √19.2 = 4.38",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1285.62,
    "kind": "cards",
    "heading": "Exam Terminology · Two Variation Parts",
    "cards": [
      {
        "t": 1285.62,
        "label": "Inside Each Group",
        "big": "Within-Group",
        "sub": "Own group variance (σᵢ²)",
        "tone": "teal"
      },
      {
        "t": 1292.0,
        "label": "Group vs Combined",
        "big": "Between-Group",
        "sub": "Squared mean gap (dᵢ²)",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1293.2,
        "text": "Between-group: mean gaps squared",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1298.78,
    "kind": "calcSum",
    "heading": "Standard Error · SE = SD ÷ √n",
    "given": {
      "t": 1298.78,
      "text": "Wobble of the sample mean across samples"
    },
    "steps": [
      {
        "t": 1309.5,
        "text": "Formula: Standard Error = SD ÷ √n",
        "tone": "gold"
      },
      {
        "t": 1320.5,
        "text": "Example: SD = 10 min, n = 25 → √25 = 5",
        "tone": "teal"
      },
      {
        "t": 1328.5,
        "text": "SE = 10 ÷ 5 = 2 minutes",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1302.35,
        "text": "Different samples give different means",
        "tone": "teal"
      },
      {
        "t": 1306.55,
        "text": "Sample means vary slightly",
        "tone": "gold"
      },
      {
        "t": 1313.0,
        "text": "Exam favourite: SE beside SD",
        "tone": "coral"
      },
      {
        "t": 1322.15,
        "text": "Given: SD = 10, n = 25",
        "tone": "teal"
      },
      {
        "t": 1329.65,
        "text": "SE = 10 ÷ 5 = 2",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1336.5,
    "kind": "question",
    "heading": "Your Turn · Standard Error",
    "question": "Given Variance = 1.06, Sample size n = 40",
    "subPrompt": {
      "t": 1344.5,
      "text": "Find Standard Deviation & Standard Error"
    },
    "hold": {
      "start": 1352.341,
      "dur": 25.0,
      "end": 1377.341,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1338.15,
        "text": "Pause if you need time",
        "tone": "teal"
      },
      {
        "t": 1345.5,
        "text": "Given: Variance = 1.06, n = 40",
        "tone": "gold"
      },
      {
        "t": 1349.6,
        "text": "Find SD and Standard Error",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1377.66,
    "kind": "calcSum",
    "heading": "Check · Standard Error",
    "given": {
      "t": 1377.66,
      "text": "Variance = 1.06, n = 40"
    },
    "steps": [
      {
        "t": 1378.5,
        "text": "SD = √1.06 = 1.03  |  √40 = 6.32",
        "tone": "teal"
      },
      {
        "t": 1384.5,
        "text": "SE = 1.03 ÷ 6.32 = 0.16 (never ÷ 40)",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1381.4,
        "text": "√40 = 6.32",
        "tone": "gold"
      },
      {
        "t": 1387.5,
        "text": "Divide by √n, never by n",
        "tone": "coral"
      }
    ]
  }
];
