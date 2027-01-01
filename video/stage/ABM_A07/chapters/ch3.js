window.ABM_A07_CHAPTERS = window.ABM_A07_CHAPTERS || {};
window.ABM_A07_CHAPTERS[3] = [
  {
    "t0": 884.84,
    "kind": "cards",
    "heading": "Three Quick Spread Properties",
    "cards": [
      {
        "t": 884.84,
        "label": "Flat Bonus",
        "big": "Origin (+b)",
        "sub": "Shift every observation",
        "tone": "teal"
      },
      {
        "t": 891.5,
        "label": "Target Scaling",
        "big": "Scale (×k)",
        "sub": "Multiply every observation",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 898.3,
    "kind": "cards",
    "heading": "Property 1 · Identical Observations",
    "cards": [
      {
        "t": 898.3,
        "label": "All Values Equal",
        "big": "25, 25, 25, 25",
        "sub": "Every gap from mean is 0",
        "tone": "teal"
      },
      {
        "t": 907.5,
        "label": "Spread Result",
        "big": "σ² = 0, σ = 0",
        "sub": "Zero variance & zero SD",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 916.58,
    "kind": "cards",
    "heading": "Property 2 · Change of Origin (+b)",
    "cards": [
      {
        "t": 916.58,
        "label": "Bonus",
        "big": "+₹10,000",
        "sub": "All rows",
        "tone": "teal"
      },
      {
        "t": 927.5,
        "label": "Mean",
        "big": "x̄+₹10k",
        "sub": "Shifts",
        "tone": "teal"
      },
      {
        "t": 938.0,
        "label": "Gaps",
        "big": "Fixed",
        "sub": "No change",
        "tone": "gold"
      },
      {
        "t": 948.0,
        "label": "Origin",
        "big": "SD Same",
        "sub": "+b unchanged",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 931.85,
        "text": "Gaps stay fixed",
        "tone": "teal"
      },
      {
        "t": 949.8,
        "text": "Shift +b: SD unchanged",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 957.94,
    "kind": "cards",
    "heading": "Property 3 · Change of Scale (SD)",
    "cards": [
      {
        "t": 957.94,
        "label": "Triple Targets",
        "big": "Y = 3X",
        "sub": "Every gap stretches ×3",
        "tone": "teal"
      },
      {
        "t": 967.0,
        "label": "New SD",
        "big": "3 × SD",
        "sub": "Scales linearly with k",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 974.5,
        "label": "Negative k",
        "big": "|k| × SD",
        "sub": "Always non-negative",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 982.46,
    "kind": "cards",
    "heading": "Property 3 · Change of Scale (Variance)",
    "cards": [
      {
        "t": 982.46,
        "label": "Squared Gaps",
        "big": "3² = 9",
        "sub": "Variance scales by k²",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 992.0,
        "label": "Formula",
        "big": "a² · Var(X)",
        "sub": "Var(aX+b) = a²·Var(X)",
        "tone": "teal"
      },
      {
        "t": 1000.0,
        "label": "Drop Constant",
        "big": "Ignore +b",
        "sub": "Scale old Var by a²",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1008.36,
    "kind": "calcSum",
    "heading": "Scaling Rule · Y = 3X + 10",
    "given": {
      "t": 1008.36,
      "text": "SD(X) = 5, Var(X) = 25 · Y = 3X + 10"
    },
    "steps": [
      {
        "t": 1019.0,
        "text": "Drop +10 (origin shift = no spread change)",
        "tone": "coral"
      },
      {
        "t": 1029.5,
        "text": "New SD = 3 × 5 = 15",
        "tone": "gold"
      },
      {
        "t": 1040.0,
        "text": "New Var = 3² × 25 = 9 × 25 = 225",
        "tone": "gold"
      },
      {
        "t": 1051.5,
        "text": "Rule: SD scales by |k|, Var by k²",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1012.5,
        "text": "Worked check: Y = 3X + 10",
        "tone": "teal"
      },
      {
        "t": 1020.2,
        "text": "Scale ×3, shift +10",
        "tone": "gold"
      },
      {
        "t": 1025.05,
        "text": "Find new SD and variance",
        "tone": "teal"
      },
      {
        "t": 1041.05,
        "text": "New variance = 3² × 25 = 225",
        "tone": "gold"
      },
      {
        "t": 1053.1,
        "text": "+b: no change · ×k: SD×k, Var×k²",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1062.8,
    "kind": "question",
    "heading": "Your Turn · Scaling Rule",
    "question": "Var(X) = 7 · Transform Y = 5X − 4",
    "subPrompt": {
      "t": 1071.5,
      "text": "Find New Variance & New SD"
    },
    "hold": {
      "start": 1077.931,
      "dur": 15.0,
      "end": 1092.931,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1065.0,
        "text": "Given: Variance of X = 7",
        "tone": "gold"
      },
      {
        "t": 1073.6,
        "text": "Find new variance and new SD",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1093.18,
    "kind": "calcSum",
    "heading": "Check · Y = 5X − 4",
    "given": {
      "t": 1093.18,
      "text": "Var(X) = 7 · Y = 5X − 4"
    },
    "steps": [
      {
        "t": 1095.5,
        "text": "Drop −4 completely (shift ignored)",
        "tone": "coral"
      },
      {
        "t": 1101.0,
        "text": "New Var = 5² × 7 = 25 × 7 = 175",
        "tone": "gold"
      },
      {
        "t": 1108.5,
        "text": "New SD = √175 = 13.23",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1104.35,
        "text": "New variance = 25 × 7 = 175",
        "tone": "gold"
      },
      {
        "t": 1109.2,
        "text": "New SD = √175 = 13.23",
        "tone": "teal"
      }
    ]
  }
];
