window.ABM_A13_CHAPTERS = window.ABM_A13_CHAPTERS || {};
window.ABM_A13_CHAPTERS[2] = [
  {
    "t0": 429.42,
    "kind": "cards",
    "heading": "Treasury Desk · Value at Risk (VaR)",
    "cards": [
      {
        "t": 429.42,
        "label": "Left Tail Only",
        "big": "One-Tailed",
        "sub": "Max loss at confidence %",
        "tone": "coral",
        "cues": [
          {
            "t": 437.54,
            "text": "Bond prices shift daily with interest rates"
          },
          {
            "t": 443.68,
            "text": "Market risk in one figure: VaR"
          },
          {
            "t": 451.1,
            "text": "Max normal loss for period & confidence"
          },
          {
            "t": 462.5,
            "text": "1-day 95% VaR = ₹98.70 lakh"
          },
          {
            "t": 469.42,
            "text": "What does 95% VaR mean?"
          },
          {
            "t": 470.66,
            "text": "95 of 100 days: loss ≤ ₹98.70 lakh"
          },
          {
            "t": 478.92,
            "text": "Worst 5 of 100 days: loss exceeds mark"
          },
          {
            "t": 485.04,
            "text": "Trap 2: VaR is strictly one-tailed"
          },
          {
            "t": 488.0,
            "text": "Guards left loss tail, not right profit"
          },
          {
            "t": 495.74,
            "text": "Never use 2-tailed 1.96 or 2.58"
          }
        ]
      },
      {
        "t": 504.38,
        "label": "Exam z-Values",
        "big": "1.645 · 2.33",
        "sub": "95%: 1.645/1.65 · 99%: 2.33",
        "tone": "gold",
        "highlightAt": 504.38,
        "cues": [
          {
            "t": 509.12,
            "text": "95% 1-tail z: 1.645 or 1.65"
          },
          {
            "t": 516.12,
            "text": "Use exam's stated z; else try 1.645"
          },
          {
            "t": 524.32,
            "text": "99% 1-tail z: 2.33 (from 2.326)"
          },
          {
            "t": 531.68,
            "text": "90% 1-tail z: 1.28"
          },
          {
            "t": 536.43,
            "text": "Trap: 1.645 is 90% only if two-tailed"
          }
        ]
      }
    ],
    "t1": 544.08
  },
  {
    "t0": 544.08,
    "kind": "cards",
    "heading": "Worked Sum · One-Day Parametric VaR",
    "cards": [
      {
        "t": 544.08,
        "label": "Formula",
        "big": "V × z × σ",
        "sub": "₹50 cr · daily σ = 1.2%",
        "tone": "amber",
        "cues": [
          {
            "t": 552.46,
            "text": "1-Day VaR = Position × z × Daily σ"
          },
          {
            "t": 563.3,
            "text": "Worked example: government bond portfolio"
          },
          {
            "t": 566.18,
            "text": "Position = ₹50 cr; daily σ = 1.2% (0.012)"
          },
          {
            "t": 574.58,
            "text": "95% VaR (z = 1.645): 50 × 1.645"
          }
        ]
      },
      {
        "t": 582.26,
        "label": "1-Day VaR",
        "big": "95% · 99%",
        "sub": "Same ₹50 crore, two levels",
        "tone": "teal",
        "highlightAt": 582.26,
        "cues": [
          {
            "t": 587.62,
            "text": "Subtotal: 50 × 1.645 = 82.25"
          },
          {
            "t": 590.68,
            "text": "Multiply: 82.25 × 0.012 = 0.987"
          },
          {
            "t": 594.78,
            "text": "95% 1-Day VaR = ₹0.987 cr (₹98.70 L)"
          },
          {
            "t": 602.32,
            "text": "99% 1-Day VaR on ₹50 cr (z = 2.33)"
          },
          {
            "t": 611.28,
            "text": "50 × 2.33 = 116.5; × 0.012"
          },
          {
            "t": 621.7,
            "text": "99% 1-Day VaR = ₹1.398 cr (₹139.80 L)"
          },
          {
            "t": 628.86,
            "text": "Higher confidence demands a wider cushion"
          }
        ]
      }
    ],
    "t1": 633.0
  },
  {
    "t0": 633.0,
    "kind": "cards",
    "heading": "Multi-Day VaR · Square-Root-of-Time Rule",
    "cards": [
      {
        "t": 633.0,
        "label": "10-Day Rule",
        "big": "× √T",
        "sub": "Never multiply by 10",
        "tone": "coral",
        "cues": [
          {
            "t": 639.3,
            "text": "Capital horizon: 10-day VaR on ₹50 cr"
          },
          {
            "t": 645.62,
            "text": "Trap 3: 10-day VaR ≠ 10 × 1-day VaR"
          },
          {
            "t": 653.06,
            "text": "Independent daily swings partly offset"
          },
          {
            "t": 660.38,
            "text": "SD and VaR grow with √T (root time)"
          }
        ]
      },
      {
        "t": 666.4,
        "label": "10-Day VaR",
        "big": "√10 × 1-Day",
        "sub": "No brackets needed: start with √10",
        "tone": "teal",
        "highlightAt": 666.4,
        "cues": [
          {
            "t": 673.18,
            "text": "95% 10-Day: √10 = 3.1622776"
          },
          {
            "t": 683.64,
            "text": "Multiply: 3.1622776 × 0.987"
          },
          {
            "t": 688.08,
            "text": "95% 10-Day VaR = ₹3.1212 cr (₹312.12 L)"
          },
          {
            "t": 695.4,
            "text": "99% 10-Day: √10 = 3.1622776"
          },
          {
            "t": 704.4,
            "text": "3.1622776 × 1.398 = ₹4.4209 crore"
          },
          {
            "t": 711.28,
            "text": "Check: 0.012 × √10 = 0.0379473"
          },
          {
            "t": 721.98,
            "text": "0.0379473 × 2.33 × 50 = ₹4.4209 cr"
          },
          {
            "t": 730.44,
            "text": "Hook: VaR guards 1 tail, scales by √T"
          }
        ]
      }
    ],
    "t1": 736.7
  },
  {
    "t0": 736.7,
    "kind": "cards",
    "heading": "Your Turn · 1-Day & 10-Day 99% VaR",
    "cards": [
      {
        "t": 736.7,
        "label": "Given",
        "big": "₹20 cr · 1%",
        "sub": "99% (z = 2.33) · 1d & 10d",
        "tone": "amber",
        "cues": [
          {
            "t": 738.42,
            "text": "Position ₹20 cr; daily σ = 1% (0.01)"
          },
          {
            "t": 747.28,
            "text": "Find 1-day & 10-day 99% VaR (z = 2.33)"
          }
        ]
      },
      {
        "t": 778.78,
        "label": "Answer",
        "big": "₹46.6L · ₹1.47cr",
        "sub": "1-day 0.466 cr × √10",
        "tone": "teal",
        "highlightAt": 778.78,
        "cues": [
          {
            "t": 780.12,
            "text": "1-Day VaR: 20 × 2.33 = 46.6"
          },
          {
            "t": 785.0,
            "text": "Subtotal: 20 × 2.33 = 46.6"
          },
          {
            "t": 787.82,
            "text": "46.6 × 0.01 = ₹0.4660 cr (₹46.60 L)"
          },
          {
            "t": 797.8,
            "text": "10-Day VaR: √10 = 3.1622776"
          },
          {
            "t": 803.87,
            "text": "3.1622776 × 0.466 = ₹1.4736 crore"
          },
          {
            "t": 811.76,
            "text": "10-day VaR is ~3.16× daily, never 10×"
          }
        ]
      }
    ],
    "t1": 818.4
  },
  {
    "t0": 818.4,
    "kind": "cards",
    "heading": "Reverse Scaling · Month to Day (÷ √N)",
    "cards": [
      {
        "t": 818.4,
        "label": "Rule",
        "big": "÷ √25 = ÷ 5",
        "sub": "Never divide by 25",
        "tone": "coral",
        "cues": [
          {
            "t": 823.5,
            "text": "Given monthly σ = 5% (25 trading days)"
          },
          {
            "t": 833.28,
            "text": "Never use monthly σ raw or divide by 25"
          },
          {
            "t": 839.86,
            "text": "Scaling up multiplies by √25"
          },
          {
            "t": 846.52,
            "text": "Month to day divides by √(trading days)"
          },
          {
            "t": 852.0,
            "text": "Worked example: monthly sheet to 1-day VaR"
          },
          {
            "t": 856.28,
            "text": "₹40 cr, monthly σ 5%, 25 trading days"
          },
          {
            "t": 863.2,
            "text": "Find 1-day 95% VaR (z = 1.65)"
          }
        ]
      },
      {
        "t": 870.24,
        "label": "Worked Sum",
        "big": "Step by Step",
        "sub": "₹40 cr · monthly σ 5% · z 1.65",
        "tone": "teal",
        "highlightAt": 870.24,
        "cues": [
          {
            "t": 873.28,
            "text": "Step 1: √25 = 5; divide 0.05 by 5"
          },
          {
            "t": 878.48,
            "text": "Daily σ = 0.05 ÷ 5 = 0.01 (1%)"
          },
          {
            "t": 886.2,
            "text": "Step 2: Position × z × Daily σ"
          },
          {
            "t": 890.74,
            "text": "40 × 1.65 = 66"
          },
          {
            "t": 895.28,
            "text": "66 × 0.01 = ₹0.66 crore (₹66 lakh)"
          },
          {
            "t": 903.78,
            "text": "Check: monthly VaR ÷ √25"
          },
          {
            "t": 909.5,
            "text": "Monthly VaR: 40 × 1.65 × 0.05 = ₹3.30 cr"
          },
          {
            "t": 915.8,
            "text": "Daily VaR: ₹3.30 cr ÷ 5 = ₹0.66 cr"
          },
          {
            "t": 920.9,
            "text": "Hook: month to day divides by √days"
          }
        ]
      }
    ],
    "t1": 927.74
  },
  {
    "t0": 927.74,
    "kind": "cards",
    "heading": "Your Turn · Monthly σ to Daily VaR",
    "cards": [
      {
        "t": 927.74,
        "label": "Given",
        "big": "₹25 cr · 6%",
        "sub": "25 days · 95% (z = 1.645)",
        "tone": "amber",
        "cues": [
          {
            "t": 929.38,
            "text": "₹25 cr book; monthly σ 6% (25 days)"
          },
          {
            "t": 937.08,
            "text": "Find 1-day 95% VaR (z = 1.645)"
          }
        ]
      },
      {
        "t": 963.33,
        "label": "Answer",
        "big": "₹49.35 lakh",
        "sub": "25 × 1.645 × 0.012",
        "tone": "teal",
        "highlightAt": 963.33,
        "cues": [
          {
            "t": 964.62,
            "text": "Scale σ down: √25 = 5"
          },
          {
            "t": 971.33,
            "text": "Daily σ = 0.06 ÷ 5 = 0.012 (1.2%)"
          },
          {
            "t": 978.52,
            "text": "25 × 1.645 = 41.125"
          },
          {
            "t": 985.14,
            "text": "41.125 × 0.012 = ₹0.4935 cr (₹49.35 L)"
          }
        ]
      }
    ],
    "t1": 994.9
  },
  {
    "t0": 994.9,
    "kind": "cards",
    "heading": "VaR with Expected Return · V(zσ − μ)",
    "cards": [
      {
        "t": 994.9,
        "label": "Formula",
        "big": "V × (zσ − μ)",
        "sub": "₹30,000 · μ 10% · σ 12%",
        "tone": "gold",
        "cues": [
          {
            "t": 1000.44,
            "text": "Longer horizon may include expected return μ"
          },
          {
            "t": 1008.44,
            "text": "Positive μ cushions loss: use zσ − μ"
          },
          {
            "t": 1015.34,
            "text": "Worked example: mean-adjusted 1-month VaR"
          },
          {
            "t": 1019.9,
            "text": "Portfolio ₹30,000; 1-month mean μ = 10%"
          },
          {
            "t": 1024.7,
            "text": "Monthly μ = 10%; monthly σ = 12%"
          },
          {
            "t": 1034.24,
            "text": "Find 1-month 95% VaR (z = 1.65)"
          },
          {
            "t": 1036.32,
            "text": "Compute zσ first, subtract μ, then × V"
          },
          {
            "t": 1046.7,
            "text": "On the calculator: 1.65 × 0.12 = 0.1980"
          }
        ]
      },
      {
        "t": 1055.92,
        "label": "1-Month VaR",
        "big": "(zσ − μ) × V",
        "sub": "Now subtract the expected return",
        "tone": "teal",
        "highlightAt": 1055.92,
        "cues": [
          {
            "t": 1063.2,
            "text": "0.1980 − 0.10 = 0.0980"
          },
          {
            "t": 1066.8,
            "text": "Multiply: 0.0980 × ₹30,000"
          },
          {
            "t": 1072.92,
            "text": "1-Month VaR = ₹2,940"
          },
          {
            "t": 1077.24,
            "text": "Check: gross tail loss minus expected gain"
          },
          {
            "t": 1084.91,
            "text": "₹5,940 − ₹3,000 = ₹2,940"
          },
          {
            "t": 1095.02,
            "text": "Sensitivity check with z = 1.645"
          },
          {
            "t": 1105.18,
            "text": "1.645 × 0.12 − 0.10 = 0.0974"
          },
          {
            "t": 1110.7,
            "text": "0.0974 × ₹30,000 = ₹2,922"
          },
          {
            "t": 1117.74,
            "text": "Always use the exact z stated"
          }
        ]
      }
    ],
    "t1": 1121.2
  },
  {
    "t0": 1121.2,
    "kind": "cards",
    "heading": "Your Turn · Mean-Adjusted 1-Month VaR",
    "cards": [
      {
        "t": 1121.2,
        "label": "Given",
        "big": "₹50,000",
        "sub": "μ 8% · σ 15% · z = 1.645",
        "tone": "amber",
        "cues": [
          {
            "t": 1123.5,
            "text": "₹50,000; 1-month μ = 8%, σ = 15%"
          },
          {
            "t": 1132.46,
            "text": "Find 1-month 95% VaR (z = 1.645)"
          }
        ]
      },
      {
        "t": 1159.02,
        "label": "Answer",
        "big": "₹8,337.50",
        "sub": "50,000 × (0.24675 − 0.08)",
        "tone": "teal",
        "highlightAt": 1159.02,
        "cues": [
          {
            "t": 1160.4,
            "text": "Step 1: 1.645 × 0.15 = 0.24675"
          },
          {
            "t": 1168.5,
            "text": "Step 2: 0.24675 − 0.08 = 0.16675"
          },
          {
            "t": 1175.76,
            "text": "Step 3: 0.16675 × ₹50,000 = ₹8,337.50"
          },
          {
            "t": 1183.2,
            "text": "Subtracting μ avoids locking excess capital"
          }
        ]
      }
    ],
    "t1": 1192.68
  },
  {
    "t0": 1192.68,
    "kind": "cards",
    "heading": "Three Methods of Computing VaR",
    "cards": [
      {
        "t": 1192.68,
        "label": "3 Approaches",
        "big": "Param · Hist · MC",
        "sub": "Which needs no bell curve?",
        "tone": "gold",
        "cues": [
          {
            "t": 1196.72,
            "text": "Parametric (variance-covariance): uses bell curve"
          },
          {
            "t": 1203.02,
            "text": "Also called the correlation method"
          },
          {
            "t": 1205.9,
            "text": "Uses asset sensitivity, volatility, correlations"
          },
          {
            "t": 1211.6,
            "text": "Bell-curve formula without random paths"
          },
          {
            "t": 1218.74,
            "text": "Method 2: Historical simulation"
          },
          {
            "t": 1221.78,
            "text": "Ranks ~500 days of real past losses"
          },
          {
            "t": 1229.24,
            "text": "Method 3: Monte Carlo random price paths"
          },
          {
            "t": 1237.58,
            "text": "Which needs no bell curve, only real data?"
          }
        ]
      },
      {
        "t": 1249.44,
        "label": "Answer",
        "big": "Historical",
        "sub": "Uses actual past losses",
        "tone": "teal",
        "highlightAt": 1249.44
      }
    ],
    "t1": 1251.22
  }
];
