window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[4] = [
  {
    "t0": 1111.761,
    "kind": "cards",
    "heading": "Kurtosis · Peak & Tail Weight",
    "cards": [
      {
        "t": 1139.641,
        "accent": "gold",
        "tag": "KURTOSIS FORMULA",
        "big": "β₂ = μ₄ ÷ μ₂²",
        "sub": "Also μ₄ ÷ σ⁴ (square μ₂!)"
      },
      {
        "t": 1186.321,
        "accent": "coral",
        "tag": "NORMAL BENCHMARK",
        "big": "β₂ = 3 · γ₂ = 0",
        "sub": "Excess kurtosis γ₂ = β₂ − 3"
      }
    ],
    "subBeats": [
      {
        "t": 1124.821,
        "text": "Same variance, yet one blows up in tail shocks"
      },
      {
        "t": 1126.05,
        "text": "Kurtosis = peak height & tail weight"
      },
      {
        "t": 1152.25,
        "text": "μ₂ = σ² → μ₂² = σ⁴"
      },
      {
        "t": 1159.4,
        "text": "Variance squared gives σ⁴ denominator"
      },
      {
        "t": 1166.65,
        "text": "Two exam traps in β₂ formula"
      },
      {
        "t": 1172.001,
        "text": "Trap 1: Dividing μ₄ by plain μ₂ inflates answer"
      },
      {
        "t": 1179.2,
        "text": "Trap 2: Normal bell curve has β₂ = 3"
      },
      {
        "t": 1188.45,
        "text": "Excess kurtosis γ₂ = β₂ − 3 (normal = 0)"
      }
    ]
  },
  {
    "t0": 1195.061,
    "kind": "cards",
    "heading": "Three Pictures of Kurtosis",
    "cards": [
      {
        "t": 1203.841,
        "accent": "teal",
        "tag": "MESO = MIDDLE",
        "big": "Mesokurtic",
        "sub": "β₂ = 3 · γ₂ = 0 (Normal)"
      },
      {
        "t": 1225.421,
        "accent": "coral",
        "tag": "LEPTO = LEAPING",
        "big": "Leptokurtic",
        "sub": "β₂ > 3 · Sharp, fat tails"
      },
      {
        "t": 1256.661,
        "accent": "gold",
        "tag": "PLATY = FLAT PLATE",
        "big": "Platykurtic",
        "sub": "β₂ < 3 · Flat, thin tails"
      }
    ],
    "subBeats": [
      {
        "t": 1207.05,
        "text": "Normal benchmark: β₂ = 3, γ₂ = 0"
      },
      {
        "t": 1214.441,
        "text": "Mesokurtic: steady daily ATM cash withdrawals"
      },
      {
        "t": 1227.55,
        "text": "Lepto = leaping tall and thin"
      },
      {
        "t": 1231.05,
        "text": "Sharper peak + heavier, fatter tails"
      },
      {
        "t": 1238.55,
        "text": "Leptokurtic: β₂ > 3, γ₂ > 0"
      },
      {
        "t": 1245.281,
        "text": "Leptokurtic: bond-yield swings & crisis shocks"
      },
      {
        "t": 1261.25,
        "text": "Flatter, broader top + thinner tails"
      },
      {
        "t": 1265.85,
        "text": "Platykurtic: β₂ < 3, γ₂ < 0"
      },
      {
        "t": 1272.081,
        "text": "Platykurtic: evenly spread 1–5 yr FD maturities"
      }
    ]
  },
  {
    "t0": 1280.178,
    "kind": "calcSum",
    "heading": "Worked Sum · Kurtosis β₂ & γ₂",
    "given": "μ₂ = 5 · μ₄ = 95 → Find β₂, γ₂, curve",
    "steps": [
      {
        "t": 1306.058,
        "label": "Square μ₂",
        "val": "5 × 5 = 25"
      },
      {
        "t": 1313.498,
        "label": "β₂ = μ₄ ÷ μ₂²",
        "val": "95 ÷ 25 = 3.80"
      },
      {
        "t": 1314.518,
        "label": "Excess γ₂",
        "val": "3.80 − 3 = +0.80"
      },
      {
        "t": 1326.078,
        "label": "Shape",
        "val": "Leptokurtic (fat tails)"
      },
      {
        "t": 1337.278,
        "label": "Trap check",
        "val": "95 ÷ 5 = 19 (forgot square!)"
      }
    ],
    "calc": {
      "t0": 1300.218,
      "presses": [
        {
          "t": 1304.018,
          "k": "5"
        },
        {
          "t": 1304.468,
          "k": "×"
        },
        {
          "t": 1304.918,
          "k": "5"
        },
        {
          "t": 1305.368,
          "k": "="
        },
        {
          "t": 1305.818,
          "k": "9"
        },
        {
          "t": 1306.268,
          "k": "5"
        },
        {
          "t": 1306.718,
          "k": "÷"
        },
        {
          "t": 1307.168,
          "k": "2"
        },
        {
          "t": 1307.618,
          "k": "5"
        },
        {
          "t": 1308.068,
          "k": "="
        },
        {
          "t": 1308.518,
          "k": "-"
        },
        {
          "t": 1308.968,
          "k": "3"
        },
        {
          "t": 1309.418,
          "k": "="
        }
      ]
    },
    "subBeats": [
      {
        "t": 1286.15,
        "text": "Given: μ₂ = 5 · μ₄ = 95"
      },
      {
        "t": 1295.95,
        "text": "Target: β₂, γ₂, and curve shape"
      },
      {
        "t": 1316.15,
        "text": "Excess γ₂ = 3.80 − 3 = +0.80"
      },
      {
        "t": 1340.85,
        "text": "Back-check: 3.80 × 25 = 95"
      }
    ]
  },
  {
    "t0": 1348.038,
    "kind": "question",
    "heading": "Your Turn · Kurtosis β₂ & γ₂",
    "question": "μ₂ = 6, μ₄ = 90. Find β₂, γ₂, and peak shape.",
    "options": [
      {
        "k": "1",
        "text": "μ₂ = 6 · μ₄ = 90",
        "t": 1356.518
      },
      {
        "k": "2",
        "text": "β₂ = ? · γ₂ = ? · Shape = ?",
        "t": 1361.458
      }
    ],
    "hold": {
      "start": 1365.758,
      "end": 1383.758,
      "dur": 18.0
    },
    "answerT": 1384.098,
    "correct": "1",
    "answerText": "β₂ = 2.50 · γ₂ = −0.50 · Platykurtic",
    "answerSub": "6² = 36 · 90 ÷ 36 = 2.50 · 2.50 − 3 = −0.50",
    "subBeats": [
      {
        "t": 1384.45,
        "text": "Square μ₂: 6 × 6 = 36"
      },
      {
        "t": 1388.95,
        "text": "β₂ = 90 ÷ 36 = 2.50"
      },
      {
        "t": 1393.15,
        "text": "Excess γ₂ = 2.50 − 3 = −0.50"
      },
      {
        "t": 1396.85,
        "text": "β₂ < 3 → Platykurtic (thin tails)"
      },
      {
        "t": 1407.038,
        "text": "Back-check: 2.50 × 36 = 90 (thinner tails)"
      }
    ]
  }
];
