window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[3] = [
  {
    "t0": 624.401,
    "kind": "cards",
    "heading": "Bowley's Quartile Skewness",
    "cards": [
      {
        "t": 648.741,
        "accent": "gold",
        "tag": "TWO-GAP FORMULA",
        "big": "(Q₃ + Q₁ − 2M) ÷ (Q₃ − Q₁)",
        "sub": "(Upper − Lower) ÷ (Upper + Lower)"
      },
      {
        "t": 697.201,
        "accent": "teal",
        "tag": "BOUNDS & USE",
        "big": "−1 to +1",
        "sub": "Works on open-ended tables"
      }
    ],
    "subBeats": [
      {
        "t": 635.181,
        "text": "Open-ended class: no mean or SD → Karl Pearson fails"
      },
      {
        "t": 654.75,
        "text": "Symmetrical: upper gap = lower gap"
      },
      {
        "t": 666.061,
        "text": "Upper gap > Lower gap → positive (right) skew"
      },
      {
        "t": 676.75,
        "text": "Ratio: (Upper − Lower) ÷ (Upper + Lower)"
      },
      {
        "t": 684.5,
        "text": "Bowley ratio uses Q₃, Q₁, and median"
      },
      {
        "t": 691.5,
        "text": "Bowley stays bounded between −1 and +1"
      },
      {
        "t": 705.901,
        "text": "Uses middle 50%; ignores outer 25% each side"
      },
      {
        "t": 708.35,
        "text": "Ignores outer 25% on each tail"
      }
    ]
  },
  {
    "t0": 713.361,
    "kind": "calcSum",
    "heading": "Worked Sum · Bowley's Skewness",
    "given": "Q₁ = ₹20L · Median (Q₂) = ₹26L · Q₃ = ₹40L",
    "steps": [
      {
        "t": 734.161,
        "label": "Upper gap",
        "val": "40 − 26 = 14"
      },
      {
        "t": 732.901,
        "label": "Lower gap",
        "val": "26 − 20 = 6"
      },
      {
        "t": 744.721,
        "label": "Numerator",
        "val": "14 − 6 = 8"
      },
      {
        "t": 732.901,
        "label": "Denominator",
        "val": "40 − 20 = 20"
      },
      {
        "t": 734.161,
        "label": "Bowley Sk",
        "val": "8 ÷ 20 = +0.40 (Right)"
      }
    ],
    "subBeats": [
      {
        "t": 726.05,
        "text": "Use the two-gap view first"
      },
      {
        "t": 735.75,
        "text": "Lower gap: 26 − 20 = 6"
      },
      {
        "t": 746.15,
        "text": "Denominator: Q₃ − Q₁ = 40 − 20 = 20"
      },
      {
        "t": 753.55,
        "text": "8 ÷ 20 = +0.40"
      },
      {
        "t": 766.941,
        "text": "Direct check: (40 + 20 − 52) ÷ 20 = 8 ÷ 20 = +0.40"
      },
      {
        "t": 773.5,
        "text": "Q₃ + Q₁ = 60 · 2 × Median = 52"
      },
      {
        "t": 780.0,
        "text": "(60 − 52) ÷ 20 = +0.40 confirmed"
      },
      {
        "t": 786.041,
        "text": "Upper gap wider than lower → balances lean right"
      }
    ]
  },
  {
    "t0": 787.101,
    "kind": "question",
    "heading": "Your Turn · Bowley's Skewness",
    "question": "Q₁ = ₹15L, Q₂ = ₹27L, Q₃ = ₹35L. Find Sk & tilt.",
    "options": [
      {
        "k": "1",
        "text": "Q₁ = ₹15L · Median Q₂ = ₹27L",
        "t": 792.281
      },
      {
        "k": "2",
        "text": "Q₃ = ₹35L · Bowley Sk = ?",
        "t": 797.201
      }
    ],
    "hold": {
      "start": 804.231,
      "end": 819.231,
      "dur": 15.0
    },
    "answerT": 819.581,
    "correct": "1",
    "answerText": "Sk = −0.20 · Negatively skewed",
    "answerSub": "Upper 8, Lower 12 → (8 − 12) ÷ 20 = −0.20",
    "subBeats": [
      {
        "t": 799.25,
        "text": "Find Bowley's Sk and tilt"
      },
      {
        "t": 819.95,
        "text": "Upper = 35 − 27 = 8 · Lower = 12"
      },
      {
        "t": 829.35,
        "text": "Numerator: 8 − 12 = −4"
      },
      {
        "t": 833.45,
        "text": "Denominator: 35 − 15 = 20"
      },
      {
        "t": 837.55,
        "text": "−4 ÷ 20 = −0.20 (negative skew)"
      },
      {
        "t": 848.021,
        "text": "Direct check: (35 + 15 − 54) ÷ 20 = −4 ÷ 20 = −0.20"
      }
    ]
  },
  {
    "t0": 860.041,
    "kind": "cards",
    "heading": "Moment Skewness · μ₂, μ₃ & β₁",
    "cards": [
      {
        "t": 876.181,
        "accent": "teal",
        "tag": "CENTRAL MOMENTS",
        "big": "μ₂ = σ² · μ₃ (cubed)",
        "sub": "Cubing keeps + and − signs"
      },
      {
        "t": 904.581,
        "accent": "gold",
        "tag": "PEARSON BETA-ONE",
        "big": "β₁ = μ₃² ÷ μ₂³",
        "sub": "Symmetrical → μ₃ = 0"
      }
    ],
    "subBeats": [
      {
        "t": 868.0,
        "text": "Central moments average powers of gaps"
      },
      {
        "t": 879.35,
        "text": "Cube deviations for third moment μ₃"
      },
      {
        "t": 885.65,
        "text": "Cubing preserves + and − signs"
      },
      {
        "t": 892.8,
        "text": "Positive gaps stay plus; negative stay minus"
      },
      {
        "t": 900.241,
        "text": "Every odd central moment = 0 if symmetrical"
      }
    ]
  },
  {
    "t0": 915.681,
    "kind": "trap",
    "heading": "Sharpest Trap · Sign of Skewness",
    "myth": {
      "t": 928.641,
      "title": "TRAP",
      "big": "β₁ Tells Direction"
    },
    "rule": {
      "t": 940.001,
      "title": "RULE",
      "big": "β₁ ≥ 0 · μ₃ gives direction"
    },
    "subBeats": [
      {
        "t": 932.25,
        "text": "How to find skew direction from moments?"
      },
      {
        "t": 937.65,
        "text": "Read μ₃ sign for direction"
      },
      {
        "t": 947.301,
        "text": "γ₁ = ±√β₁ = μ₃ ÷ σ³ (carries sign of μ₃)"
      }
    ]
  },
  {
    "t0": 952.201,
    "kind": "calcSum",
    "heading": "Worked Sum · Moment Skewness",
    "given": "μ₂ = 4 · μ₃ = −16 → Find β₁, γ₁, tilt",
    "steps": [
      {
        "t": 977.481,
        "label": "μ₃²",
        "val": "(−16)² = 256"
      },
      {
        "t": 989.321,
        "label": "μ₂³",
        "val": "4 × 4 × 4 = 64"
      },
      {
        "t": 986.641,
        "label": "β₁",
        "val": "256 ÷ 64 = 4.00"
      },
      {
        "t": 1006.161,
        "label": "Tilt & γ₁",
        "val": "μ₃ < 0 → Negative · γ₁ = −2.00"
      },
      {
        "t": 1026.621,
        "label": "SD check",
        "val": "σ = 2, σ³ = 8 → −16 ÷ 8 = −2"
      }
    ],
    "calc": {
      "t0": 969.401,
      "presses": [
        {
          "t": 977.481,
          "k": "1"
        },
        {
          "t": 977.931,
          "k": "6"
        },
        {
          "t": 978.381,
          "k": "×"
        },
        {
          "t": 978.831,
          "k": "1"
        },
        {
          "t": 979.281,
          "k": "6"
        },
        {
          "t": 979.731,
          "k": "="
        },
        {
          "t": 980.181,
          "k": "4"
        },
        {
          "t": 980.631,
          "k": "×"
        },
        {
          "t": 981.081,
          "k": "4"
        },
        {
          "t": 981.531,
          "k": "×"
        },
        {
          "t": 981.981,
          "k": "4"
        },
        {
          "t": 982.431,
          "k": "="
        },
        {
          "t": 982.881,
          "k": "2"
        },
        {
          "t": 983.331,
          "k": "5"
        },
        {
          "t": 983.781,
          "k": "6"
        },
        {
          "t": 984.231,
          "k": "÷"
        },
        {
          "t": 984.681,
          "k": "6"
        },
        {
          "t": 985.131,
          "k": "4"
        },
        {
          "t": 985.581,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 958.35,
        "text": "Given: μ₂ = 4 · μ₃ = −16"
      },
      {
        "t": 965.35,
        "text": "Target: β₁, γ₁, and skew class"
      },
      {
        "t": 969.75,
        "text": "Step 1: numerator μ₃² = (−16)²"
      },
      {
        "t": 990.95,
        "text": "256 ÷ 64 = 4.00"
      },
      {
        "t": 996.65,
        "text": "β₁ = +4, yet μ₃ = −16 (negative)"
      },
      {
        "t": 1013.55,
        "text": "Check via SD: σ = √4 = 2"
      },
      {
        "t": 1028.35,
        "text": "γ₁ = −16 ÷ 8 = −2 · (−2)² = 4"
      }
    ]
  },
  {
    "t0": 1038.921,
    "kind": "question",
    "heading": "Your Turn · Moment Skewness",
    "question": "μ₂ = 9, μ₃ = −27: find β₁, γ₁, and tilt",
    "options": [
      {
        "k": "1",
        "text": "μ₂ = 9 · μ₃ = −27",
        "t": 1045.201
      },
      {
        "k": "2",
        "text": "β₁ = ? · Direction = ? · γ₁ = ?",
        "t": 1050.521
      }
    ],
    "hold": {
      "start": 1056.731,
      "end": 1071.731,
      "dur": 15.0
    },
    "answerT": 1071.981,
    "correct": "1",
    "answerText": "β₁ = 1.00 · Negative · γ₁ = −1.00",
    "answerSub": "27² = 729 · 9³ = 729 → 729 ÷ 729 = 1.00",
    "subBeats": [
      {
        "t": 1055.25,
        "text": "Pause and compute β₁, γ₁, and tilt"
      },
      {
        "t": 1074.441,
        "text": "SD check: σ = 3, σ³ = 27 → −27 ÷ 27 = −1"
      },
      {
        "t": 1080.35,
        "text": "μ₂³ = 9 × 9 × 9 = 729"
      },
      {
        "t": 1086.95,
        "text": "β₁ = 729 ÷ 729 = 1.00"
      },
      {
        "t": 1093.95,
        "text": "μ₃ = −27 < 0 → Negative · γ₁ = −1"
      },
      {
        "t": 1096.841,
        "text": "μ₃ = −27 < 0 → Negatively skewed, γ₁ = −1.00"
      },
      {
        "t": 1104.2,
        "text": "SD check: σ = 3 → −27 ÷ 27 = −1.00"
      }
    ]
  }
];
