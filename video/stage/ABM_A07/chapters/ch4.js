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
    }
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
    ]
  }
];
