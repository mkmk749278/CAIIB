window.ABM_A13_CHAPTERS = window.ABM_A13_CHAPTERS || {};
window.ABM_A13_CHAPTERS[3] = [
  {
    "t0": 1251.22,
    "kind": "cards",
    "heading": "Options Desk · Call, Put & Payoffs",
    "cards": [
      {
        "t": 1251.22,
        "label": "Right, Not Obligation",
        "big": "Call & Put",
        "sub": "European (expiry) vs. American",
        "tone": "gold",
        "cues": [
          {
            "t": 1257.86,
            "text": "Importer buys FX call to cap rate"
          },
          {
            "t": 1267.72,
            "text": "Option gives a right, never obligation"
          },
          {
            "t": 1273.54,
            "text": "Buy at strike or walk away cheaper"
          },
          {
            "t": 1279.46,
            "text": "Two exercise styles: European vs American"
          },
          {
            "t": 1282.22,
            "text": "European: exercised on expiry date only"
          },
          {
            "t": 1290.76,
            "text": "American: exercised any day up to expiry"
          }
        ]
      },
      {
        "t": 1296.82,
        "label": "Value & Payoff",
        "big": "Max(0, ···)",
        "sub": "Intrinsic + Time Value",
        "tone": "teal",
        "highlightAt": 1296.82,
        "cues": [
          {
            "t": 1304.54,
            "text": "European call payoff: max(S − K, 0)"
          },
          {
            "t": 1311.74,
            "text": "European put payoff: max(K − S, 0)"
          },
          {
            "t": 1319.32,
            "text": "Price = Intrinsic Value + Time Value"
          },
          {
            "t": 1326.52,
            "text": "Time Value = premium for favourable move"
          },
          {
            "t": 1334.64,
            "text": "Higher volatility raises both calls & puts"
          }
        ]
      }
    ],
    "t1": 1344.58
  },
  {
    "t0": 1344.58,
    "kind": "cards",
    "heading": "Put-Call Parity · Balance Scale",
    "cards": [
      {
        "t": 1344.58,
        "label": "Exact Equality",
        "big": "C + PV(K) = P + S",
        "sub": "Same non-dividend asset & K",
        "tone": "amber",
        "cues": [
          {
            "t": 1349.86,
            "text": "Same non-dividend asset, strike K, expiry T"
          },
          {
            "t": 1358.2,
            "text": "Left pan: 1 European call + PV(K)"
          },
          {
            "t": 1366.22,
            "text": "PV(K) = K × discount factor (e^−rT)"
          },
          {
            "t": 1374.5,
            "text": "Right pan: 1 European put + spot S"
          },
          {
            "t": 1381.76,
            "text": "Both pans pay identically at expiry"
          },
          {
            "t": 1389.02,
            "text": "No arbitrage: C + PV(K) = P + S"
          }
        ]
      },
      {
        "t": 1400.3,
        "label": "Key Trap",
        "big": "European Only",
        "sub": "Early exercise breaks parity",
        "tone": "coral",
        "highlightAt": 1400.3,
        "cues": [
          {
            "t": 1407.42,
            "text": "American early exercise breaks the balance"
          },
          {
            "t": 1414.08,
            "text": "Hook: parity holds for European options only"
          }
        ]
      }
    ],
    "t1": 1418.8
  },
  {
    "t0": 1418.8,
    "kind": "cards",
    "heading": "Worked Sum · Put Price via Parity",
    "cards": [
      {
        "t": 1418.8,
        "label": "Inputs",
        "big": "S 520 · K 500",
        "sub": "Call ₹42 · DF 0.96",
        "tone": "gold",
        "cues": [
          {
            "t": 1422.22,
            "text": "Non-dividend stock: Spot S = ₹520"
          },
          {
            "t": 1426.9,
            "text": "European call: K = ₹500, C = ₹42, DF = 0.96"
          },
          {
            "t": 1436.8,
            "text": "Find fair price of matching European put"
          },
          {
            "t": 1440.1,
            "text": "Step 1: compute PV(K) = K × DF"
          },
          {
            "t": 1443.66,
            "text": "PV(K) = 500 × 0.96 = ₹480"
          }
        ]
      },
      {
        "t": 1450.88,
        "label": "Put Price",
        "big": "C + PV(K) − S",
        "sub": "Isolate the put price",
        "tone": "teal",
        "highlightAt": 1450.88,
        "cues": [
          {
            "t": 1459.56,
            "text": "Step 2: P = 480 + 42 − 520"
          },
          {
            "t": 1467.88,
            "text": "Fair European put price = ₹2"
          },
          {
            "t": 1470.44,
            "text": "Verify both pans of the scale"
          },
          {
            "t": 1477.26,
            "text": "Left 42 + 480 = ₹522; Right 2 + 520 = ₹522"
          },
          {
            "t": 1488.08,
            "text": "Exact balance: ₹522 = ₹522"
          },
          {
            "t": 1489.6,
            "text": "Put quoted at ₹7 → ₹5 arbitrage gap"
          }
        ]
      }
    ],
    "t1": 1498.4
  },
  {
    "t0": 1498.4,
    "kind": "cards",
    "heading": "Your Turn · Call Price via Parity",
    "cards": [
      {
        "t": 1498.4,
        "label": "Given",
        "big": "S 310 · K 300",
        "sub": "Put ₹8 · DF 0.95",
        "tone": "amber",
        "cues": [
          {
            "t": 1500.76,
            "text": "Non-dividend stock: Spot S = ₹310"
          },
          {
            "t": 1505.22,
            "text": "European put: K = ₹300, P = ₹8, DF = 0.95"
          },
          {
            "t": 1515.54,
            "text": "Find fair price of matching European call"
          }
        ]
      },
      {
        "t": 1533.92,
        "label": "Answer",
        "big": "₹33",
        "sub": "310 + 8 − 285 = ₹33",
        "tone": "teal",
        "highlightAt": 1533.92,
        "cues": [
          {
            "t": 1535.32,
            "text": "Step 1: PV(K) = 300 × 0.95 = ₹285"
          },
          {
            "t": 1544.04,
            "text": "Isolate call: C = P + S − PV(K)"
          },
          {
            "t": 1551.38,
            "text": "8 + 310 = ₹318"
          },
          {
            "t": 1555.62,
            "text": "318 − 285 = ₹33 (fair call price)"
          },
          {
            "t": 1560.86,
            "text": "Check: 33 + 285 = 318 = 8 + 310"
          }
        ]
      }
    ],
    "t1": 1569.56
  },
  {
    "t0": 1569.56,
    "kind": "cards",
    "heading": "Option Pricing Models & Greeks",
    "cards": [
      {
        "t": 1569.56,
        "label": "5 Inputs & Greeks",
        "big": "S · K · T · r · σ",
        "sub": "Black-Scholes & Binomial",
        "tone": "gold",
        "cues": [
          {
            "t": 1578.7,
            "text": "5 inputs: S, K, T, r, volatility σ"
          },
          {
            "t": 1587.9,
            "text": "Excluded: expected stock growth rate"
          },
          {
            "t": 1594.32,
            "text": "Pricing relies on hedging, not direction"
          },
          {
            "t": 1601.78,
            "text": "Memorise exact 5 inputs for MCQs"
          },
          {
            "t": 1606.36,
            "text": "Five-input model: Black-Scholes"
          },
          {
            "t": 1610.4,
            "text": "Second pricing model: Binomial tree"
          },
          {
            "t": 1613.66,
            "text": "Binomial: price steps up or down each node"
          },
          {
            "t": 1622.14,
            "text": "Delta: sensitivity to underlying share price"
          },
          {
            "t": 1629.24,
            "text": "Vega: volatility; Theta: daily time decay"
          },
          {
            "t": 1637.76,
            "text": "One day passes, option loses value"
          },
          {
            "t": 1640.5,
            "text": "The option is worth a little less"
          },
          {
            "t": 1643.5,
            "text": "Which Greek measures pure time decay?"
          }
        ]
      },
      {
        "t": 1648.86,
        "label": "Time-Decay Greek",
        "big": "Theta",
        "sub": "Value lost per passing day",
        "tone": "teal",
        "highlightAt": 1648.86
      }
    ],
    "t1": 1649.74
  }
];
